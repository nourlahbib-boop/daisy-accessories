import { useState } from 'react';
import { Eye, Plus, Search, Sparkles, X } from 'lucide-react';
import {
  CATEGORIES,
  productMinPrice,
  type ProductItem,
  type ProductSize,
} from '../data/products';
import { STORE_CONFIG } from '../data/storeConfig';

interface CatalogSectionProps {
  products: ProductItem[];
  onAddToCart: (product: ProductItem, size?: ProductSize) => void;
}

export function CatalogSection({ products, onAddToCart }: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [search, setSearch] = useState('');
  const [detailProduct, setDetailProduct] = useState<ProductItem | null>(null);
  const [detailSizeId, setDetailSizeId] = useState<string | null>(null);

  const categories = Array.from(
    new Set([...CATEGORIES, ...products.map((p) => p.category).filter(Boolean)]),
  );

  const openDetail = (product: ProductItem) => {
    setDetailProduct(product);
    setDetailSizeId(product.sizes?.[0]?.id ?? null);
  };

  const filtered = products.filter((item) => {
    const matchesCat = selectedCategory === 'Tous' || item.category === selectedCategory;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      q === '' ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const detailSize = detailProduct?.sizes?.find((size) => size.id === detailSizeId);
  const detailPrice = detailSize?.priceTnd ?? detailProduct?.priceTnd ?? 0;

  return (
    <section id="boutique" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#B85032] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#E9B44C]" />
              Nos Créations
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-[#241E1C] sm:text-4xl">
              La Boutique de l&apos;Atelier
            </h2>
            <p className="mt-1.5 text-sm text-[#6B5A50]">
              Choisissez vos pièces préférées et ajoutez-les à votre panier en un clic.
            </p>
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9B877A]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un sac, crochet..."
              className="w-full rounded-full border border-[#DFD2C4] bg-white py-2.5 pr-4 pl-10 text-sm text-[#241E1C] placeholder:text-[#9B877A] focus:border-[#B85032] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {['Tous', ...categories].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'border-[#B85032] bg-[#B85032] text-white shadow-xs'
                    : 'border-[#E2D6C8] bg-white text-[#5A4A42] hover:border-[#B85032] hover:text-[#B85032]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-[#E7DDD1] bg-white p-12 text-center">
            <p className="font-serif text-2xl font-bold text-[#241E1C]">
              Aucun article trouvé 🌸
            </p>
            <p className="mt-2 text-sm text-[#6B5A50]">
              Essayez un autre mot-clé ou affichez toutes les catégories.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E8DDD0] bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="relative overflow-hidden bg-[#F5EFE7]">
                    <img
                      src={product.image}
                      alt={product.name}
                      onClick={() => openDetail(product)}
                      className="h-56 w-full cursor-pointer object-cover transition duration-300 group-hover:scale-105"
                    />
                    {product.badge && (
                      <span className="absolute top-3 left-3 rounded-full bg-[#FAF6F0]/95 px-3 py-1 text-[11px] font-bold text-[#B85032] shadow-xs">
                        {product.badge}
                      </span>
                    )}
                    {!product.inStock && (
                      <span className="absolute top-3 right-3 rounded-full bg-[#241E1C]/85 px-3 py-1 text-[11px] font-semibold text-white">
                        Épuisé
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="text-[11px] font-semibold tracking-wider text-[#6B7B5C] uppercase">
                      {product.category}
                    </div>
                    <h3 className="mt-1 font-serif text-xl font-bold text-[#241E1C]">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#6B5A50]">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[#F2EAE0] px-5 py-3.5">
                  <div>
                    <div className="font-serif text-xl font-bold text-[#B85032]">
                      {product.sizes?.length
                        ? `dès ${productMinPrice(product)}`
                        : product.priceTnd}{' '}
                      {STORE_CONFIG.currency}
                    </div>
                    {product.sizes?.length ? (
                      <div className="text-[10px] font-semibold text-[#8C6D5D]">
                        {product.sizes.length} tailles disponibles
                      </div>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openDetail(product)}
                      title="Voir les détails"
                      aria-label={`Voir ${product.name}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2D6C8] text-[#5A4A42] transition hover:border-[#B85032] hover:text-[#B85032]"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      disabled={!product.inStock}
                      onClick={() =>
                        product.sizes?.length ? openDetail(product) : onAddToCart(product)
                      }
                      className="inline-flex items-center gap-1 rounded-full bg-[#B85032] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#9D4026] disabled:cursor-not-allowed disabled:bg-stone-300"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{product.sizes?.length ? 'Choisir' : 'Ajouter'}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      {detailProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#241E1C]/50 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E7DDD1] bg-[#FAF6F0] shadow-2xl">
            <button
              type="button"
              onClick={() => setDetailProduct(null)}
              aria-label="Fermer"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#241E1C] shadow-sm hover:bg-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid sm:grid-cols-2">
              <img
                src={detailProduct.image}
                alt={detailProduct.name}
                className="h-64 w-full object-cover sm:h-full"
              />
              <div className="flex flex-col justify-between p-6">
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-[#6B7B5C] uppercase">
                    {detailProduct.category}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-[#241E1C]">
                    {detailProduct.name}
                  </h3>
                  <div className="mt-2 font-serif text-2xl font-bold text-[#B85032]">
                    {detailPrice} {STORE_CONFIG.currency}
                  </div>

                  {detailProduct.sizes && detailProduct.sizes.length > 0 && (
                    <div className="mt-3">
                      <div className="text-[10px] font-bold tracking-wider text-[#7D6A5E] uppercase">
                        Choisissez la taille
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-2">
                        {detailProduct.sizes.map((size) => {
                          const active = size.id === detailSizeId;
                          return (
                            <button
                              key={size.id}
                              type="button"
                              onClick={() => setDetailSizeId(size.id)}
                              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                                active
                                  ? 'border-[#B85032] bg-[#B85032] text-white'
                                  : 'border-[#E2D6C8] bg-white text-[#5A4A42] hover:border-[#B85032]'
                              }`}
                            >
                              {size.label || 'Taille'} · {size.priceTnd} {STORE_CONFIG.currency}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <p className="mt-4 text-sm leading-relaxed text-[#5A4A42]">
                    {detailProduct.description}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!detailProduct.inStock}
                  onClick={() => {
                    onAddToCart(detailProduct, detailSize);
                    setDetailProduct(null);
                  }}
                  className="mt-6 w-full rounded-full bg-[#B85032] py-3 text-sm font-semibold text-white transition hover:bg-[#9D4026] disabled:bg-stone-300"
                >
                  {detailProduct.inStock
                    ? `Ajouter au panier — ${detailPrice} ${STORE_CONFIG.currency}`
                    : 'Article épuisé'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
