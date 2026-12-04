import { useState } from 'react';
import { PackagePlus, RotateCcw, Users, X } from 'lucide-react';
import {
  CATEGORIES,
  type OrderRecord,
  type ProductCategory,
  type ProductItem,
  type VisitorEntry,
} from '../data/products';
import { STORE_CONFIG } from '../data/storeConfig';

interface AtelierEditorModalProps {
  isOpen: boolean;
  products: ProductItem[];
  visitors: VisitorEntry[];
  orders: OrderRecord[];
  onClose: () => void;
  onUpdateProduct: (updated: ProductItem) => void;
  onAddProduct: (created: ProductItem) => void;
  onDeleteProduct: (id: string) => void;
  onResetCatalog: () => void;
}

const IMAGE_PRESETS = [
  { label: 'Sac Traditionnel (Couffin)', value: `${import.meta.env.BASE_URL}images/sac-traditionnel.jpg` },
  { label: 'Sac en Crochet Marguerite', value: `${import.meta.env.BASE_URL}images/sac-crochet.jpg` },
  { label: 'Accessoire Traditionnel', value: `${import.meta.env.BASE_URL}images/acc-traditionnel.jpg` },
  { label: 'Accessoire Moderne Daisy', value: `${import.meta.env.BASE_URL}images/acc-moderne.jpg` },
];

export function AtelierEditorModal({
  isOpen,
  products,
  visitors,
  orders,
  onClose,
  onUpdateProduct,
  onAddProduct,
  onDeleteProduct,
  onResetCatalog,
}: AtelierEditorModalProps) {
  const [tab, setTab] = useState<'articles' | 'visiteurs'>('articles');
  const [newName, setNewName] = useState('');
  const [newCat, setNewCat] = useState<ProductCategory>('Sacs en Crochet');
  const [newPrice, setNewPrice] = useState('55');
  const [newBadge, setNewBadge] = useState('Nouveau 🌸');
  const [newDesc, setNewDesc] = useState('');
  const [newImage, setNewImage] = useState(IMAGE_PRESETS[1].value);

  if (!isOpen) return null;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddProduct({
      id: `prod-${Date.now()}`,
      name: newName.trim(),
      category: newCat,
      priceTnd: Math.max(1, Number(newPrice) || 1),
      badge: newBadge.trim() || undefined,
      description: newDesc.trim() || 'Création artisanale faite main par Besma Jerbi.',
      image: newImage.trim() || IMAGE_PRESETS[0].value,
      inStock: true,
    });
    setNewName('');
    setNewDesc('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#241E1C]/50 p-4 backdrop-blur-xs">
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#E5D8CA] bg-[#FAF6F0] shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5D8CA] bg-white px-6 py-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#241E1C]">
              Mode Éditeur — Atelier de {STORE_CONFIG.founder}
            </h2>
            <p className="text-xs text-[#6B5A50]">
              Modifiez vos articles, prix et descriptions en direct ou consultez les visiteurs.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-full border border-[#E2D6C8] bg-[#FAF6F0] p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setTab('articles')}
                className={`rounded-full px-3.5 py-1.5 transition ${
                  tab === 'articles' ? 'bg-[#B85032] text-white' : 'text-[#5A4A42]'
                }`}
              >
                Articles &amp; Prix ({products.length})
              </button>
              <button
                type="button"
                onClick={() => setTab('visiteurs')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition ${
                  tab === 'visiteurs' ? 'bg-[#B85032] text-white' : 'text-[#5A4A42]'
                }`}
              >
                <Users className="h-3.5 w-3.5" />
                <span>Visiteurs &amp; Commandes ({visitors.length})</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l'éditeur"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5D8CA] text-[#4A3B34] hover:bg-[#FAF6F0]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'articles' ? (
            <div className="space-y-6">
              {/* Add New Product Form */}
              <form
                onSubmit={handleAdd}
                className="rounded-2xl border border-[#E5D8CA] bg-white p-5"
              >
                <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-[#B85032] uppercase">
                  <PackagePlus className="h-4 w-4" />
                  <span>Ajouter un nouvel article</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Nom du sac / accessoire *"
                    className="rounded-xl border border-[#DFD2C4] px-3 py-2 text-sm focus:border-[#B85032] focus:outline-none"
                  />
                  <select
                    value={newCat}
                    onChange={(e) => setNewCat(e.target.value as ProductCategory)}
                    className="rounded-xl border border-[#DFD2C4] px-3 py-2 text-sm focus:border-[#B85032] focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    placeholder="Prix (DT) *"
                    className="rounded-xl border border-[#DFD2C4] px-3 py-2 text-sm focus:border-[#B85032] focus:outline-none"
                  />
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={newBadge}
                    onChange={(e) => setNewBadge(e.target.value)}
                    placeholder="Badge (ex: Nouveau 🌸)"
                    className="rounded-xl border border-[#DFD2C4] px-3 py-2 text-sm focus:border-[#B85032] focus:outline-none"
                  />
                  <select
                    value={newImage}
                    onChange={(e) => setNewImage(e.target.value)}
                    className="rounded-xl border border-[#DFD2C4] px-3 py-2 text-sm focus:border-[#B85032] focus:outline-none"
                  >
                    {IMAGE_PRESETS.map((p) => (
                      <option key={p.label} value={p.value}>
                        Photo : {p.label}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  rows={2}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Description de l'article..."
                  className="mt-3 w-full rounded-xl border border-[#DFD2C4] px-3 py-2 text-sm focus:border-[#B85032] focus:outline-none"
                />
                <div className="mt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={onResetCatalog}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7D6A5E] hover:text-[#B85032]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Réinitialiser les 8 articles de départ</span>
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-[#B85032] px-5 py-2 text-xs font-semibold text-white hover:bg-[#9D4026]"
                  >
                    + Ajouter à la boutique
                  </button>
                </div>
              </form>

              {/* Edit Existing Articles */}
              <div className="space-y-3">
                {products.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-[#E5D8CA] bg-white p-4"
                  >
                    <div className="grid gap-3 sm:grid-cols-12">
                      <div className="sm:col-span-4">
                        <label className="text-[10px] font-bold text-[#7D6A5E] uppercase">
                          Nom
                        </label>
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) =>
                            onUpdateProduct({ ...item, name: e.target.value })
                          }
                          className="mt-1 w-full rounded-lg border border-[#DFD2C4] px-2.5 py-1.5 text-sm"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="text-[10px] font-bold text-[#7D6A5E] uppercase">
                          Catégorie
                        </label>
                        <select
                          value={item.category}
                          onChange={(e) =>
                            onUpdateProduct({
                              ...item,
                              category: e.target.value as ProductCategory,
                            })
                          }
                          className="mt-1 w-full rounded-lg border border-[#DFD2C4] px-2.5 py-1.5 text-sm"
                        >
                          {CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[10px] font-bold text-[#7D6A5E] uppercase">
                          Prix ({STORE_CONFIG.currency})
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={item.priceTnd}
                          onChange={(e) =>
                            onUpdateProduct({
                              ...item,
                              priceTnd: Math.max(1, Number(e.target.value) || 1),
                            })
                          }
                          className="mt-1 w-full rounded-lg border border-[#DFD2C4] px-2.5 py-1.5 text-sm font-bold text-[#B85032]"
                        />
                      </div>
                      <div className="flex items-end justify-between gap-2 sm:col-span-3">
                        <label className="flex items-center gap-1.5 text-xs font-medium text-[#4A3B34]">
                          <input
                            type="checkbox"
                            checked={item.inStock}
                            onChange={(e) =>
                              onUpdateProduct({ ...item, inStock: e.target.checked })
                            }
                            className="accent-[#B85032]"
                          />
                          En stock
                        </label>
                        <button
                          type="button"
                          onClick={() => onDeleteProduct(item.id)}
                          className="rounded-lg border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                        >
                          Supprimer
                        </button>
                      </div>
                    </div>

                    <div className="mt-2.5">
                      <label className="text-[10px] font-bold text-[#7D6A5E] uppercase">
                        Description
                      </label>
                      <textarea
                        rows={2}
                        value={item.description}
                        onChange={(e) =>
                          onUpdateProduct({ ...item, description: e.target.value })
                        }
                        className="mt-1 w-full rounded-lg border border-[#DFD2C4] px-2.5 py-1.5 text-xs text-[#4A3B34]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="rounded-2xl border border-[#E2C8B8] bg-[#FFF8F3] p-4 text-xs leading-relaxed text-[#6B4E42]">
                <strong>Note technique :</strong> Ce site étant hébergé statiquement sur GitHub Pages,
                le journal ci-dessous enregistre les visiteurs ayant saisi leur nom complet et les
                commandes passées depuis ce navigateur. Pour centraliser les visites de tous les
                téléphones à distance, vous pouvez connecter un formulaire gratuit (ex. Formspree ou
                Google Sheets).
              </div>

              {/* Visitors list */}
              <div className="rounded-2xl border border-[#E5D8CA] bg-white p-5">
                <h3 className="font-serif text-xl font-bold text-[#241E1C]">
                  Visiteurs enregistrés ({visitors.length})
                </h3>
                {visitors.length === 0 ? (
                  <p className="mt-2 text-sm text-[#7D6A5E]">
                    Aucun visiteur enregistré pour le moment.
                  </p>
                ) : (
                  <div className="mt-3 space-y-2">
                    {visitors.map((v) => (
                      <div
                        key={v.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#F0E6DA] bg-[#FAF6F0]/70 px-4 py-2.5 text-xs"
                      >
                        <div>
                          <span className="font-bold text-[#241E1C]">{v.fullName}</span>
                          {v.detail && <span className="ml-2 text-[#6B5A50]">({v.detail})</span>}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-[#F2D3C8] px-2.5 py-0.5 text-[10px] font-bold text-[#8E361E] uppercase">
                            {v.source}
                          </span>
                          <span className="text-[#7D6A5E]">{v.visitedAt}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Orders list */}
              <div className="rounded-2xl border border-[#E5D8CA] bg-white p-5">
                <h3 className="font-serif text-xl font-bold text-[#241E1C]">
                  Historique des commandes ({orders.length})
                </h3>
                {orders.length === 0 ? (
                  <p className="mt-2 text-sm text-[#7D6A5E]">
                    Aucune commande enregistrée pour le moment.
                  </p>
                ) : (
                  <div className="mt-3 space-y-3">
                    {orders.map((ord) => (
                      <div
                        key={ord.id}
                        className="rounded-xl border border-[#F0E6DA] bg-[#FAF6F0]/70 p-4 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-[#241E1C]">
                          <span>
                            {ord.fullName} • {ord.phone}
                          </span>
                          <span className="text-[#B85032]">
                            {ord.totalTnd} {STORE_CONFIG.currency}
                          </span>
                        </div>
                        <p className="mt-1 text-[#5A4A42]">
                          📧 {ord.email} • 📍 {ord.city} — {ord.address}
                        </p>
                        <p className="mt-1 text-[#6B5A50]">Articles : {ord.itemsSummary}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
