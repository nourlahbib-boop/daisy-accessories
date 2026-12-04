import { STORE_CONFIG } from '../data/storeConfig';

const ACCESS_KEY = 'daisy_editor_access_v1';
const REMEMBER_DAYS = 30;

interface StoredAccess {
  grantedAt: number;
  remember: boolean;
}

async function sha256Hex(value: string): Promise<string> {
  if (!globalThis.crypto?.subtle) {
    throw new Error(
      'Connexion sécurisée requise pour vérifier le code. Ouvrez le site en HTTPS puis réessayez.',
    );
  }
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function verifyEditorCode(code: string): Promise<boolean> {
  const normalized = code.replace(/\s+/g, '');
  if (!normalized) return false;
  const hash = await sha256Hex(normalized);
  return hash === STORE_CONFIG.editorPinHash;
}

export function grantEditorAccess(remember: boolean): void {
  const payload: StoredAccess = { grantedAt: Date.now(), remember };
  try {
    if (remember) {
      localStorage.setItem(ACCESS_KEY, JSON.stringify(payload));
      sessionStorage.removeItem(ACCESS_KEY);
    } else {
      sessionStorage.setItem(ACCESS_KEY, JSON.stringify(payload));
      localStorage.removeItem(ACCESS_KEY);
    }
  } catch {
    /* le stockage peut être bloqué (navigation privée) : l'accès reste valable pour la page */
  }
}

export function hasEditorAccess(): boolean {
  const read = (storage: Storage): StoredAccess | null => {
    try {
      const raw = storage.getItem(ACCESS_KEY);
      return raw ? (JSON.parse(raw) as StoredAccess) : null;
    } catch {
      return null;
    }
  };

  const session = read(sessionStorage);
  if (session) return true;

  const saved = read(localStorage);
  if (!saved) return false;

  const expired = Date.now() - saved.grantedAt > REMEMBER_DAYS * 24 * 60 * 60 * 1000;
  if (expired) {
    try {
      localStorage.removeItem(ACCESS_KEY);
    } catch {
      /* ignore */
    }
    return false;
  }
  return true;
}

export function revokeEditorAccess(): void {
  try {
    localStorage.removeItem(ACCESS_KEY);
    sessionStorage.removeItem(ACCESS_KEY);
  } catch {
    /* ignore */
  }
}
