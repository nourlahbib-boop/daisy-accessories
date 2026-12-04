/**
 * Calcule le condensat SHA-256 d'un code d'accès à l'Espace Créatrice.
 *
 * Utilisation :
 *   npm run hash-pin -- "mon-nouveau-code"
 *
 * Copiez ensuite le résultat dans STORE_CONFIG.editorPinHash
 * (src/data/storeConfig.ts).
 */
import { createHash } from 'node:crypto';

const code = process.argv[2];

if (!code) {
  console.error('Usage : npm run hash-pin -- "mon-nouveau-code"');
  process.exit(1);
}

const normalized = code.replace(/\s+/g, '');
console.log(createHash('sha256').update(normalized).digest('hex'));
