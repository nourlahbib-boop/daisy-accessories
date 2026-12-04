import { Lock, ShoppingBag } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';

interface NavbarProps {
  cartCount: number;
  cartTotalTnd: number;
  visitorName: string | null;
  onOpenCart: () => void;
  onOpenEditor: () => void;
}

export function Navbar({
  cartCount,
  cartTotalTnd,
  visitorName,
  onOpenCart,
  onOpenEditor,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E7DDD1] bg-[#FAF6F0]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <a href="#accueil" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B85032]/30 bg-white shadow-sm">
            <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
              <circle cx="16" cy="7" r="3.5" fill="#FFFDF9" stroke="#E2D6C8" />
              <circle cx="16" cy="25" r="3.5" fill="#FFFDF9" stroke="#E2D6C8" />
              <circle cx="7" cy="16" r="3.5" fill="#FFFDF9" stroke="#E2D6C8" />
              <circle cx="25" cy="16" r="3.5" fill="#FFFDF9" stroke="#E2D6C8" />
              <circle cx="9.8" cy="9.8" r="3.2" fill="#FFFDF9" stroke="#E2D6C8" />
              <circle cx="22.2" cy="22.2" r="3.2" fill="#FFFDF9" stroke="#E2D6C8" />
              <circle cx="22.2" cy="9.8" r="3.2" fill="#FFFDF9" stroke="#E2D6C8" />
              <circle cx="9.8" cy="22.2" r="3.2" fill="#FFFDF9" stroke="#E2D6C8" />
              <circle cx="16" cy="16" r="4.8" fill="#E9B44C" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="font-serif text-xl font-bold tracking-wide text-[#241E1C] sm:text-2xl">
              {STORE_CONFIG.brandName}
            </div>
            <div className="text-[11px] font-medium tracking-wider text-[#8C6D5D] uppercase">
              par {STORE_CONFIG.founder}
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-[#5A4A42] md:flex">
          <a href="#boutique" className="transition hover:text-[#B85032]">
            Boutique
          </a>
          <a href="#apropos" className="transition hover:text-[#B85032]">
            L&apos;Atelier
          </a>
          <a href="#contact" className="transition hover:text-[#B85032]">
            Livraison &amp; Contact
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {visitorName && (
            <span className="hidden rounded-full bg-[#F2E7DC] px-3 py-1 text-xs font-medium text-[#6B4E42] lg:inline-block">
              Bonjour, {visitorName} 🌸
            </span>
          )}

          <button
            type="button"
            onClick={onOpenEditor}
            title="Espace réservé à la créatrice"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D8C9BA] bg-white px-3 py-2 text-xs font-semibold text-[#4A3B34] transition hover:border-[#B85032] hover:text-[#B85032]"
          >
            <Lock className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Espace Besma</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 rounded-full bg-[#B85032] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#9D4026]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Panier</span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px]">
              {cartCount} • {cartTotalTnd} {STORE_CONFIG.currency}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
