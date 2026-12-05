import { Heart, ShoppingBag, Sparkles, Truck } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';

interface HeroSectionProps {
  onOpenCart: () => void;
}

export function HeroSection({ onOpenCart }: HeroSectionProps) {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden border-b border-[#E7DDD1] bg-artisan-pattern py-12 sm:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E2C8B8] bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-semibold text-[#B85032] shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#E9B44C]" />
            <span>Artisanat Tunisien • Crochet &amp; Accessoires Mignons 🌸</span>
          </div>

          <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.08] text-[#241E1C] sm:text-5xl lg:text-6xl">
            L&apos;élégance <span className="italic text-[#B85032]">traditionnelle</span>, la douceur du fait main.
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5E5049]">
            Bienvenue chez <strong>{STORE_CONFIG.brandName}</strong> par{' '}
            <strong>{STORE_CONFIG.founder}</strong> : des couffins tressés main en trois tailles,
            des sacs en crochet fleuris, des sebhas et machmoums en ambre, des portes-clés et de
            jolis accessoires créés avec passion.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#boutique"
              className="inline-flex items-center gap-2 rounded-full bg-[#B85032] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#9D4026]"
            >
              <span>Découvrir la boutique</span>
            </a>
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4C3B3] bg-white px-5 py-3 text-sm font-semibold text-[#241E1C] transition hover:border-[#B85032] hover:text-[#B85032]"
            >
              <ShoppingBag className="h-4 w-4 text-[#B85032]" />
              <span>Ouvrir mon Panier</span>
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 rounded-2xl border border-[#EAE0D5] bg-white/85 px-3.5 py-2.5 text-xs text-[#4A3B34]">
              <Heart className="h-4 w-4 shrink-0 text-[#B85032]" />
              <span>100% Fait main par Besma</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl border border-[#EAE0D5] bg-white/85 px-3.5 py-2.5 text-xs text-[#4A3B34]">
              <Truck className="h-4 w-4 shrink-0 text-[#6B7B5C]" />
              <span>Livraison partout en Tunisie</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl border border-[#EAE0D5] bg-white/85 px-3.5 py-2.5 text-xs text-[#4A3B34]">
              <Sparkles className="h-4 w-4 shrink-0 text-[#E9B44C]" />
              <span>Traditionnel &amp; Moderne</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#E5D8CA] bg-white p-3 shadow-lg">
            <img
              src={`${import.meta.env.BASE_URL}images/hero-besma-jerbi.jpg`}
              alt="Élégance artisanale signée Besma Jerbi : pochettes brodées dorées, sac en crochet à monture en bois et accessoires faits main"
              className="w-full rounded-[1.5rem] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
