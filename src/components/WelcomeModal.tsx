import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';

interface WelcomeModalProps {
  onRegisterVisitor: (fullName: string) => void;
  onDismiss: () => void;
}

export function WelcomeModal({ onRegisterVisitor, onDismiss }: WelcomeModalProps) {
  const [fullName, setFullName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = fullName.trim();
    if (!trimmed) return;
    onRegisterVisitor(trimmed);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#241E1C]/45 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-3xl border border-[#E5D8CA] bg-[#FAF6F0] p-6 shadow-2xl sm:p-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F2D3C8] text-[#B85032]">
          <Sparkles className="h-6 w-6" />
        </div>

        <h2 className="mt-4 text-center font-serif text-3xl font-bold text-[#241E1C]">
          Bienvenue chez {STORE_CONFIG.brandName} 🌸
        </h2>
        <p className="mt-2 text-center text-sm text-[#6B5A50]">
          Entrez votre <strong>nom complet</strong> pour signer le livre d&apos;or de l&apos;atelier de{' '}
          <strong>{STORE_CONFIG.founder}</strong> et découvrir nos créations.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Ex : Meriem Ben Salah"
            className="w-full rounded-full border border-[#DCCEC0] bg-white px-4 py-3 text-sm text-[#241E1C] placeholder:text-[#9B877A] focus:border-[#B85032] focus:outline-none"
          />

          <button
            type="submit"
            className="w-full rounded-full bg-[#B85032] py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#9D4026]"
          >
            Entrer dans la boutique ✨
          </button>
        </form>

        <button
          type="button"
          onClick={onDismiss}
          className="mt-3 block w-full text-center text-xs text-[#8C786C] underline-offset-2 hover:underline"
        >
          Continuer sans renseigner mon nom
        </button>
      </div>
    </div>
  );
}
