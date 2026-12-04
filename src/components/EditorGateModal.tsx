import { useState } from 'react';
import { KeyRound, Lock, X } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';
import { verifyEditorCode } from '../lib/editorAccess';

interface EditorGateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlocked: (remember: boolean) => void;
}

export function EditorGateModal({ isOpen, onClose, onUnlocked }: EditorGateModalProps) {
  const [code, setCode] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [isChecking, setIsChecking] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || isChecking) return;

    setIsChecking(true);
    setError('');
    try {
      const valid = await verifyEditorCode(code);
      if (valid) {
        setCode('');
        onUnlocked(remember);
      } else {
        setError('Code incorrect. Vérifiez le code à 8 chiffres.');
        setCode('');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Vérification impossible.');
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#241E1C]/55 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#E5D8CA] bg-[#FAF6F0] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5D8CA] bg-white text-[#4A3B34] hover:bg-[#F3ECE2]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="px-7 pt-8 pb-7">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F2D3C8]">
            <Lock className="h-6 w-6 text-[#B85032]" />
          </div>

          <h2 className="mt-4 text-center font-serif text-2xl font-bold text-[#241E1C]">
            Espace Créatrice
          </h2>
          <p className="mt-1 text-center text-xs leading-relaxed text-[#6B5A50]">
            Accès réservé à {STORE_CONFIG.founder}.
            <br />
            Saisissez votre code personnel pour modifier les articles.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="editor-code"
                className="mb-1.5 block text-[10px] font-bold tracking-wider text-[#7D6A5E] uppercase"
              >
                Code d&apos;accès
              </label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9B877A]" />
                <input
                  id="editor-code"
                  type="password"
                  inputMode="numeric"
                  autoComplete="current-password"
                  autoFocus
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-[#DFD2C4] bg-white py-3 pr-4 pl-10 text-center text-lg tracking-[0.35em] text-[#241E1C] focus:border-[#B85032] focus:outline-none"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-[#5A4A42]">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="accent-[#B85032]"
              />
              Rester connectée sur cet appareil (30 jours)
            </label>

            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isChecking || !code.trim()}
              className="w-full rounded-full bg-[#B85032] py-3 text-sm font-semibold text-white transition hover:bg-[#9D4026] disabled:cursor-not-allowed disabled:bg-stone-300"
            >
              {isChecking ? 'Vérification…' : 'Déverrouiller l’atelier'}
            </button>
          </form>

          <p className="mt-4 text-center text-[10px] leading-relaxed text-[#9B877A]">
            Les visiteurs n&apos;ont pas besoin de ce code : il protège uniquement le Mode Éditeur.
          </p>
        </div>
      </div>
    </div>
  );
}
