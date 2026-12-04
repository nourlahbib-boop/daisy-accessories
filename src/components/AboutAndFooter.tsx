import { ExternalLink, Heart, Lock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';

const CURRENT_YEAR = new Date().getFullYear();

interface AboutAndFooterProps {
  onOpenEditor: () => void;
}

export function AboutAndFooter({ onOpenEditor }: AboutAndFooterProps) {
  return (
    <>
      {/* About Section */}
      <section id="apropos" className="border-t border-[#E7DDD1] bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold tracking-widest text-[#B85032] uppercase">
              Notre Histoire
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-[#241E1C] sm:text-4xl">
              L&apos;Atelier de {STORE_CONFIG.founder}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5A4A42]">
              Chaque pièce de <strong>{STORE_CONFIG.brandName}</strong> est imaginée et réalisée à
              la main avec patience. Nous réunissons la beauté du savoir-faire traditionnel tunisien
              — osier tressé, broderie et pompons — et la tendresse du crochet fleuri et des
              accessoires modernes.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5A4A42]">
              Que vous cherchiez un couffin pour vos journées ensoleillées, un sac en crochet
              marguerite ou un petit bijou mignon à offrir, chaque création raconte une histoire
              authentique.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="rounded-3xl border border-[#EADFD3] bg-[#FAF6F0] p-6">
              <Heart className="h-6 w-6 text-[#B85032]" />
              <h3 className="mt-3 font-serif text-xl font-bold text-[#241E1C]">
                Savoir-faire Fait Main
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6B5A50]">
                Des finitions soignées, des matières naturelles et des détails délicats sur chaque
                modèle.
              </p>
            </div>
            <div className="rounded-3xl border border-[#EADFD3] bg-[#FAF6F0] p-6">
              <MapPin className="h-6 w-6 text-[#6B7B5C]" />
              <h3 className="mt-3 font-serif text-xl font-bold text-[#241E1C]">
                Livraison à Domicile
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6B5A50]">
                Paiement à la livraison possible. Le livreur reçoit votre numéro et votre adresse
                exacte dès confirmation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Footer */}
      <footer id="contact" className="border-t border-[#E7DDD1] bg-[#F3ECE2] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="font-serif text-2xl font-bold text-[#241E1C]">
                {STORE_CONFIG.brandName}
              </div>
              <p className="mt-1 text-xs font-semibold tracking-wider text-[#8C6D5D] uppercase">
                Par {STORE_CONFIG.founder}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#6B5A50]">
                {STORE_CONFIG.tagline}
              </p>
            </div>

            <div className="space-y-2 text-xs text-[#4A3B34]">
              <div className="font-bold tracking-wider text-[#B85032] uppercase">
                Contact &amp; Commandes
              </div>
              <a
                href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-[#B85032]"
              >
                <MessageCircle className="h-4 w-4 text-[#6B7B5C]" />
                <span>WhatsApp : {STORE_CONFIG.whatsappDisplay}</span>
              </a>
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-[#B85032]"
              >
                <ExternalLink className="h-4 w-4 text-[#B85032]" />
                <span>Instagram : {STORE_CONFIG.instagramHandle}</span>
              </a>
              <a
                href={STORE_CONFIG.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-[#B85032]"
              >
                <ExternalLink className="h-4 w-4 text-[#1877F2]" />
                <span>Facebook : Daisy Accessories</span>
              </a>
              {STORE_CONFIG.email && (
                <a
                  href={`mailto:${STORE_CONFIG.email}`}
                  className="flex items-center gap-2 hover:text-[#B85032]"
                >
                  <Mail className="h-4 w-4 text-[#8C6D5D]" />
                  <span>{STORE_CONFIG.email}</span>
                </a>
              )}
            </div>

            <div className="flex flex-col items-start justify-between gap-4 md:items-end">
              <button
                type="button"
                onClick={onOpenEditor}
                className="inline-flex items-center gap-2 rounded-full border border-[#D4C3B3] bg-white px-4 py-2 text-xs font-semibold text-[#4A3B34] hover:border-[#B85032] hover:text-[#B85032]"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Espace Créatrice (accès par code)</span>
              </button>
              <p className="text-[11px] text-[#7D6A5E]">
                © {CURRENT_YEAR} {STORE_CONFIG.brandName} — Par {STORE_CONFIG.founder}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
