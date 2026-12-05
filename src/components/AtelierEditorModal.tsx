import { useMemo, useRef, useState } from 'react';
import {
  Download,
  ImagePlus,
  Lock,
  PackagePlus,
  Plus,
  RotateCcw,
  Upload,
  Users,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  defaultCouffinSizes,
  normalizeProducts,
  type OrderRecord,
  type ProductCategory,
  type ProductItem,
  type ProductSize,
  type VisitorEntry,
} from '../data/products';
import { STORE_CONFIG } from '../data/storeConfig';
import { uploadProductPhoto } from '../lib/catalogApi';
import { isSupabaseConfigured } from '../lib/supabase';
import { fileToOptimizedDataUrl } from '../lib/image';

interface AtelierEditorModalProps {
  isOpen: boolean;
  products: ProductItem[];
  visitors: VisitorEntry[];
  orders: OrderRecord[];
  onClose: () => void;
  onLock: () => void;
  onUpdateProduct: (updated: ProductItem) => void;
  onAddProduct: (created: ProductItem) => void;
  onDeleteProduct: (id: string) => void;
  onResetCatalog: () => void;
  onImportProducts: (products: ProductItem[]) => void;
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
  onLock,
  onUpdateProduct,
  onAddProduct,
  onDeleteProduct,
  onResetCatalog,
  onImportProducts,
}: AtelierEditorModalProps) {
  const [tab, setTab] = useState<'articles' | 'visiteurs'>('articles');
  const [newName, setNewName] = useState('');
  const [newCat, setNewCat] = useState<ProductCategory>('Sacs en Crochet');
  const [newPrice, setNewPrice] = useState('55');
  const [newBadge, setNewBadge] = useState('Nouveau 🌸');
  const [newDesc, setNewDesc] = useState('');
  const [newImage, setNewImage] = useState(IMAGE_PRESETS[1].value);
  const [newHasSizes, setNewHasSizes] = useState(true);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState('');
  const [notice, setNotice] = useState('');
  const importInputRef = useRef<HTMLInputElement>(null);

  // Articles présents dans la sauvegarde locale de CE navigateur mais absents
  // du catalogue en ligne (utile pour récupérer des ajouts jamais publiés).
  const localOnlyCount = useMemo(() => {
    if (!isOpen) return 0;
    try {
      const raw = localStorage.getItem('daisy_products_v1');
      if (!raw) return 0;
      const local = normalizeProducts(JSON.parse(raw));
      return local.filter((p) => !products.some((x) => x.id === p.id)).length;
    } catch {
      return 0;
    }
  }, [isOpen, products]);

  if (!isOpen) return null;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddProduct({
      id: `prod-${Date.now()}`,
      name: newName.trim(),
      category: newCat.trim() || CATEGORIES[0],
      priceTnd: Math.max(1, Number(newPrice) || 1),
      badge: newBadge.trim() || undefined,
      description: newDesc.trim() || 'Création artisanale faite main par Besma Jerbi.',
      image: newImage.trim() || IMAGE_PRESETS[0].value,
      inStock: true,
      sizes:
        newCat === 'Couffins' && newHasSizes
          ? defaultCouffinSizes(Math.max(1, Number(newPrice) || 1))
          : undefined,
    });
    setNewName('');
    setNewDesc('');
    setNewImage(IMAGE_PRESETS[1].value);
  };

  const updateSize = (
    item: ProductItem,
    index: number,
    patch: Partial<ProductSize>,
  ) => {
    const sizes = (item.sizes ?? []).map((size, i) =>
      i === index ? { ...size, ...patch } : size,
    );
    onUpdateProduct({ ...item, sizes });
  };

  const addSize = (item: ProductItem) => {
    onUpdateProduct({
      ...item,
      sizes: [
        ...(item.sizes ?? []),
        { id: `size-${Date.now()}`, label: '', priceTnd: item.priceTnd },
      ],
    });
  };

  const removeSize = (item: ProductItem, index: number) => {
    onUpdateProduct({
      ...item,
      sizes: (item.sizes ?? []).filter((_, i) => i !== index),
    });
  };

  const handlePhotoUpload = async (file: File | undefined, targetId: string) => {
    if (!file) return;
    setPhotoError('');
    setNotice('');
    setUploadingId(targetId);
    try {
      let image = await fileToOptimizedDataUrl(file);
      if (isSupabaseConfigured) {
        image = await uploadProductPhoto(image);
      }
      if (targetId === 'new') {
        setNewImage(image);
      } else {
        const current = products.find((p) => p.id === targetId);
        if (current) onUpdateProduct({ ...current, image });
      }
      setNotice(
        isSupabaseConfigured
          ? 'Photo envoyée en ligne : elle est visible par toutes vos clientes.'
          : 'Photo enregistrée. Elle est visible immédiatement dans la boutique.',
      );
    } catch (err) {
      setPhotoError(err instanceof Error ? err.message : "Impossible d'utiliser cette photo.");
    } finally {
      setUploadingId(null);
    }
  };

  const handleExport = () => {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      products,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `daisy-catalogue-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setPhotoError('');
    setNotice('Sauvegarde téléchargée : gardez ce fichier pour retrouver vos articles.');
  };

  const handleRecoverLocal = () => {
    setPhotoError('');
    setNotice('');
    try {
      const raw = localStorage.getItem('daisy_products_v1');
      if (!raw) {
        setNotice('Aucune sauvegarde dans ce navigateur.');
        return;
      }
      const local = normalizeProducts(JSON.parse(raw));
      const missing = local.filter((p) => !products.some((x) => x.id === p.id));
      if (missing.length === 0) {
        setNotice('Aucun article supplémentaire à récupérer dans ce navigateur.');
        return;
      }
      onImportProducts([...missing, ...products]);
      setNotice(
        `${missing.length} article(s) récupéré(s) depuis ce navigateur et publié(s) en ligne.`,
      );
    } catch {
      setPhotoError('La sauvegarde locale de ce navigateur est illisible.');
    }
  };

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    setPhotoError('');
    setNotice('');
    try {
      const raw = await file.text();
      const parsed = JSON.parse(raw) as { products?: ProductItem[] } | ProductItem[];
      const list = Array.isArray(parsed) ? parsed : parsed.products;
      if (!Array.isArray(list) || list.length === 0) {
        throw new Error('Ce fichier ne contient aucun article.');
      }
      const cleaned = list
        .filter((p) => p && typeof p.name === 'string' && typeof p.priceTnd === 'number')
        .map((p, index) => ({
          ...p,
          id: p.id || `prod-import-${Date.now()}-${index}`,
          category:
            typeof p.category === 'string' && p.category.trim()
              ? p.category.trim()
              : CATEGORIES[0],
          image: p.image || IMAGE_PRESETS[0].value,
          inStock: p.inStock !== false,
          description: p.description || '',
        }));
      if (cleaned.length === 0) throw new Error('Aucun article valide dans ce fichier.');
      onImportProducts(cleaned);
      setNotice(`${cleaned.length} article(s) importé(s) dans la boutique.`);
    } catch (err) {
      setPhotoError(
        err instanceof Error ? err.message : 'Fichier illisible. Utilisez un export .json.',
      );
    }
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
              Modifiez photos, noms, prix et descriptions en direct, ou consultez les visiteurs.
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
              onClick={onLock}
              title="Verrouiller l'espace créatrice"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E5D8CA] px-3 py-2 text-xs font-semibold text-[#4A3B34] hover:border-[#B85032] hover:text-[#B85032]"
            >
              <Lock className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Verrouiller</span>
            </button>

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
          <datalist id="daisy-categories">
            {CATEGORIES.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          {tab === 'articles' ? (
            <div className="space-y-6">
              {notice && (
                <p className="rounded-xl border border-[#CBDCC0] bg-[#F3F8EE] px-4 py-2.5 text-xs font-medium text-[#4F6B3E]">
                  ✓ {notice}
                </p>
              )}
              {photoError && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                  {photoError}
                </p>
              )}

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
                  <input
                    type="text"
                    required
                    list="daisy-categories"
                    value={newCat}
                    onChange={(e) => setNewCat(e.target.value)}
                    placeholder="Catégorie (libre) *"
                    className="rounded-xl border border-[#DFD2C4] px-3 py-2 text-sm focus:border-[#B85032] focus:outline-none"
                  />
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
                  <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#DFD2C4] bg-[#FAF6F0] px-2 py-1.5">
                    <img
                      src={newImage}
                      alt="Aperçu de la photo"
                      className="h-10 w-10 shrink-0 rounded-lg border border-[#E5D8CA] object-cover"
                    />
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-[#B85032] ring-1 ring-[#DFD2C4] hover:ring-[#B85032]">
                      <ImagePlus className="h-3.5 w-3.5" />
                      <span>{uploadingId === 'new' ? 'Chargement…' : 'Ma photo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          void handlePhotoUpload(e.target.files?.[0], 'new');
                          e.target.value = '';
                        }}
                      />
                    </label>
                    <select
                      value={IMAGE_PRESETS.some((p) => p.value === newImage) ? newImage : ''}
                      onChange={(e) => {
                        if (e.target.value) setNewImage(e.target.value);
                      }}
                      className="min-w-0 flex-1 rounded-lg border border-[#DFD2C4] bg-white px-2 py-1.5 text-xs focus:border-[#B85032] focus:outline-none"
                    >
                      <option value="">Modèles de photo…</option>
                      {IMAGE_PRESETS.map((p) => (
                        <option key={p.label} value={p.value}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <textarea
                  rows={2}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Description de l'article..."
                  className="mt-3 w-full rounded-xl border border-[#DFD2C4] px-3 py-2 text-sm focus:border-[#B85032] focus:outline-none"
                />

                {newCat === 'Couffins' && (
                  <label className="mt-3 flex items-start gap-2 rounded-xl bg-[#FAF6F0] px-3 py-2 text-xs text-[#5A4A42]">
                    <input
                      type="checkbox"
                      checked={newHasSizes}
                      onChange={(e) => setNewHasSizes(e.target.checked)}
                      className="mt-0.5 accent-[#B85032]"
                    />
                    <span>
                      Ajouter les 3 tailles de couffin (<strong>20 × 15</strong>,{' '}
                      <strong>25 × 18</strong>, <strong>30 × 20 cm</strong>) — le prix saisi
                      devient celui de la petite taille, +15 DT par taille suivante.
                    </span>
                  </label>
                )}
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
                        <input
                          type="text"
                          list="daisy-categories"
                          value={item.category}
                          onChange={(e) =>
                            onUpdateProduct({
                              ...item,
                              category: e.target.value,
                            })
                          }
                          className="mt-1 w-full rounded-lg border border-[#DFD2C4] px-2.5 py-1.5 text-sm"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[10px] font-bold text-[#7D6A5E] uppercase">
                          Prix de base ({STORE_CONFIG.currency})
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

                    <div className="mt-2.5 grid gap-3 rounded-xl border border-[#F0E6DA] bg-[#FAF6F0]/60 p-3 sm:grid-cols-[96px_1fr]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-24 w-24 rounded-xl border border-[#E5D8CA] bg-white object-cover"
                      />
                      <div>
                        <label className="text-[10px] font-bold text-[#7D6A5E] uppercase">
                          Photo de l&apos;article
                        </label>
                        <div className="mt-1 flex flex-wrap items-center gap-2">
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-[#B85032] ring-1 ring-[#DFD2C4] hover:ring-[#B85032]">
                            <ImagePlus className="h-3.5 w-3.5" />
                            <span>
                              {uploadingId === item.id ? 'Chargement…' : 'Changer la photo'}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                void handlePhotoUpload(e.target.files?.[0], item.id);
                                e.target.value = '';
                              }}
                            />
                          </label>
                          <select
                            value={
                              IMAGE_PRESETS.some((p) => p.value === item.image) ? item.image : ''
                            }
                            onChange={(e) => {
                              if (e.target.value) {
                                onUpdateProduct({ ...item, image: e.target.value });
                              }
                            }}
                            className="rounded-lg border border-[#DFD2C4] bg-white px-2 py-1.5 text-xs focus:border-[#B85032] focus:outline-none"
                          >
                            <option value="">Photos modèles…</option>
                            {IMAGE_PRESETS.map((p) => (
                              <option key={p.label} value={p.value}>
                                {p.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        <input
                          key={item.image}
                          type="url"
                          defaultValue={item.image.startsWith('data:') ? '' : item.image}
                          onBlur={(e) => {
                            const value = e.target.value.trim();
                            if (value && value !== item.image) {
                              onUpdateProduct({ ...item, image: value });
                            }
                          }}
                          placeholder="…ou coller un lien d'image (https://…)"
                          className="mt-2 w-full rounded-lg border border-[#DFD2C4] bg-white px-2.5 py-1.5 text-xs text-[#4A3B34]"
                        />
                        <p className="mt-1 text-[10px] text-[#9B877A]">
                          JPG, PNG ou WEBP depuis votre téléphone — la photo est allégée
                          automatiquement.
                        </p>
                      </div>
                    </div>

                    <div className="mt-2.5 rounded-xl border border-[#F0E6DA] bg-white p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="text-[10px] font-bold text-[#7D6A5E] uppercase">
                          Tailles &amp; prix
                        </label>
                        <button
                          type="button"
                          onClick={() => addSize(item)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#DFD2C4] px-2.5 py-1 text-[11px] font-semibold text-[#B85032] hover:border-[#B85032]"
                        >
                          <Plus className="h-3 w-3" />
                          Ajouter une taille
                        </button>
                      </div>

                      {item.sizes && item.sizes.length > 0 ? (
                        <div className="mt-2 space-y-1.5">
                          {item.sizes.map((size, index) => (
                            <div
                              key={size.id}
                              className="grid grid-cols-[1fr_84px_26px] items-center gap-1.5"
                            >
                              <input
                                type="text"
                                value={size.label}
                                onChange={(e) =>
                                  updateSize(item, index, { label: e.target.value })
                                }
                                placeholder="ex: 25 × 18 cm"
                                className="rounded-lg border border-[#DFD2C4] px-2 py-1.5 text-xs"
                              />
                              <input
                                type="number"
                                min="1"
                                value={size.priceTnd}
                                onChange={(e) =>
                                  updateSize(item, index, {
                                    priceTnd: Math.max(1, Number(e.target.value) || 1),
                                  })
                                }
                                aria-label={`Prix de la taille ${index + 1}`}
                                className="rounded-lg border border-[#DFD2C4] px-2 py-1.5 text-xs font-bold text-[#B85032]"
                              />
                              <button
                                type="button"
                                onClick={() => removeSize(item, index)}
                                aria-label="Supprimer cette taille"
                                className="flex h-7 w-7 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-1 text-[11px] text-[#9B877A]">
                          Aucune taille : le prix de base s&apos;applique.
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Backup / restore */}
              <div className="rounded-2xl border border-[#E5D8CA] bg-white p-5">
                <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wider text-[#B85032] uppercase">
                  <Download className="h-4 w-4" />
                  <span>Sauvegarde de votre catalogue</span>
                </div>
                <p className="text-xs leading-relaxed text-[#6B5A50]">
                  {isSupabaseConfigured
                    ? 'Chaque modification est enregistrée automatiquement en ligne : vos articles et photos sont visibles par toutes vos clientes, sur tous les téléphones. Téléchargez aussi une sauvegarde de sécurité.'
                    : 'Chaque modification est enregistrée dans ce navigateur. Téléchargez une sauvegarde pour ne rien perdre, ou importez-la sur un autre téléphone / ordinateur.'}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExport}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#B85032] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9D4026]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Télécharger ma sauvegarde
                  </button>
                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D8C9BA] bg-white px-4 py-2 text-xs font-semibold text-[#4A3B34] hover:border-[#B85032] hover:text-[#B85032]"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Importer une sauvegarde
                  </button>
                  <input
                    ref={importInputRef}
                    type="file"
                    accept=".json,application/json"
                    className="hidden"
                    onChange={(e) => {
                      void handleImportFile(e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />
                  {localOnlyCount > 0 && (
                    <button
                      type="button"
                      onClick={handleRecoverLocal}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#B85032] bg-[#FFF3EE] px-4 py-2 text-xs font-semibold text-[#B85032] hover:bg-[#FBE3D9]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Récupérer {localOnlyCount} article(s) de ce navigateur
                    </button>
                  )}
                </div>
                {localOnlyCount > 0 && (
                  <p className="mt-3 rounded-xl border border-[#E2C8B8] bg-[#FFF8F3] px-3 py-2 text-[11px] leading-relaxed text-[#6B4E42]">
                    Des articles enregistrés dans ce navigateur ne sont pas encore en ligne.
                    Cliquez sur le bouton pour les publier sans toucher aux articles déjà en ligne.
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="rounded-2xl border border-[#E2C8B8] bg-[#FFF8F3] p-4 text-xs leading-relaxed text-[#6B4E42]">
                {isSupabaseConfigured ? (
                  <>
                    <strong>En ligne :</strong> les visiteurs et les commandes sont enregistrés
                    dans la base de données de la boutique, visibles uniquement par vous.
                  </>
                ) : (
                  <>
                    <strong>Note :</strong> le journal ci-dessous enregistre les visiteurs ayant
                    saisi leur nom complet et les commandes passées depuis ce navigateur. Pour
                    recevoir les visites et les commandes de tous les téléphones, il suffit de
                    connecter un formulaire gratuit (Formspree ou Google Sheets) — demandez-le si
                    besoin.
                  </>
                )}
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
