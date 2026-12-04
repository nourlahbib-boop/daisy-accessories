import { useState } from 'react';
import { Lock, X } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';
import { signInEditor } from '../lib/catalogApi';

interface EditorLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoggedIn: () => void;
}

export function EditorLoginModal({ isOpen, onClose, onLoggedIn }: EditorLoginModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isChecking, setIsChecking] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password || isChecking) return;

    setIsChecking(true);
    setError('');
    const message = await signInEditor(email.trim(), password);
    setIsChecking(false);

    if (message) {
      setError('E-mail ou mot de passe incorrect.');
      return;
    }
    setPassword('');
    onLoggedIn();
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
            Connectez-vous une seule fois : vos modifications seront visibles par tout le monde.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-3">
            <div>
              <label
                htmlFor="editor-email"
                className="mb-1.5 block text-[10px] font-bold tracking-wider text-[#7D6A5E] uppercase"
              >
                E-mail
              </label>
              <input
                id="editor-email"
                type="email"
                autoComplete="username"
                autoFocus
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre@email.com"
                className="w-full rounded-xl border border-[#DFD2C4] bg-white px-3.5 py-2.5 text-sm text-[#241E1C] focus:border-[#B85032] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="editor-password"
                className="mb-1.5 block text-[10px] font-bold tracking-wider text-[#7D6A5E] uppercase"
              >
                Mot de passe
              </label>
              <input
                id="editor-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#DFD2C4] bg-white px-3.5 py-2.5 text-sm text-[#241E1C] focus:border-[#B85032] focus:outline-none"
              />
            </div>

            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isChecking || !email.trim() || !password}
              className="w-full rounded-full bg-[#B85032] py-3 text-sm font-semibold text-white transition hover:bg-[#9D4026] disabled:cursor-not-allowed disabled:bg-stone-300"
            >
              {isChecking ? 'Connexion…' : 'Ouvrir mon atelier'}
            </button>
          </form>

          <p className="mt-4 text-center text-[10px] leading-relaxed text-[#9B877A]">
            Les visiteurs n&apos;ont pas besoin de compte : seul l&apos;atelier est protégé.
          </p>
        </div>
      </div>
    </div>
  );
}
