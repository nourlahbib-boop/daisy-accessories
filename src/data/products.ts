export type ProductCategory =
  | 'Couffins'
  | 'Sacs en Crochet'
  | 'Accessoires'
  | 'Portes-clés'
  | 'Sebha Ambre'
  | 'Machmoum Ambre';

export interface ProductSize {
  id: string;
  /** Ex. « 25 × 18 cm » */
  label: string;
  priceTnd: number;
}

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  /** Prix de base (utilisé si l'article n'a pas de tailles) */
  priceTnd: number;
  description: string;
  badge?: string;
  image: string;
  inStock: boolean;
  /** Tailles disponibles, chacune avec son propre prix (ex. couffins) */
  sizes?: ProductSize[];
}

export interface VisitorEntry {
  id: string;
  fullName: string;
  visitedAt: string;
  source: 'bienvenue' | 'commande';
  detail?: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  notes: string;
  itemsSummary: string;
  totalTnd: number;
}

export const CATEGORIES: readonly ProductCategory[] = [
  'Couffins',
  'Sacs en Crochet',
  'Accessoires',
  'Portes-clés',
  'Sebha Ambre',
  'Machmoum Ambre',
];

const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;

/** Les trois tailles de couffin demandées par l'atelier. */
export const COUFFIN_SIZE_LABELS = ['20 × 15 cm', '25 × 18 cm', '30 × 20 cm'] as const;

export function defaultCouffinSizes(basePrice: number): ProductSize[] {
  return COUFFIN_SIZE_LABELS.map((label, index) => ({
    id: `size-${index + 1}`,
    label,
    priceTnd: basePrice + index * 15,
  }));
}

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-1',
    name: 'Couffin Kairouan Terracotta',
    category: 'Couffins',
    priceTnd: 65,
    badge: 'Best-seller',
    description:
      'Panier traditionnel tressé à la main en feuilles de palmier naturelles avec anses en cuir terracotta et motifs tissés. Disponible en trois tailles.',
    image: img('sac-traditionnel.jpg'),
    inStock: true,
    sizes: [
      { id: 'size-1', label: '20 × 15 cm', priceTnd: 65 },
      { id: 'size-2', label: '25 × 18 cm', priceTnd: 80 },
      { id: 'size-3', label: '30 × 20 cm', priceTnd: 95 },
    ],
  },
  {
    id: 'prod-2',
    name: 'Cabas Berbère Soleil',
    category: 'Couffins',
    priceTnd: 70,
    badge: 'Fait main',
    description:
      'Grand sac artisanal léger et solide, idéal pour la plage, les sorties d’été ou le marché avec finitions cousues main. Trois tailles au choix.',
    image: img('sac-traditionnel.jpg'),
    inStock: true,
    sizes: [
      { id: 'size-1', label: '20 × 15 cm', priceTnd: 70 },
      { id: 'size-2', label: '25 × 18 cm', priceTnd: 85 },
      { id: 'size-3', label: '30 × 20 cm', priceTnd: 100 },
    ],
  },
  {
    id: 'prod-3',
    name: 'Tote Bag Marguerite Crème',
    category: 'Sacs en Crochet',
    priceTnd: 68,
    badge: 'Coup de cœur 🌸',
    description:
      'Sac en crochet doux couleur crème décoré de jolies marguerites en relief. Léger, mignon et doublé à l’intérieur.',
    image: img('sac-crochet.jpg'),
    inStock: true,
  },
  {
    id: 'prod-4',
    name: 'Mini Sac Crochet Miel & Lin',
    category: 'Sacs en Crochet',
    priceTnd: 54,
    badge: 'Nouveau',
    description:
      'Petit sac bandoulière crocheté main, parfait pour emporter téléphone, clés et rouge à lèvres avec une touche poétique.',
    image: img('sac-crochet.jpg'),
    inStock: true,
  },
  {
    id: 'prod-5',
    name: 'Pochette Brodée Medina',
    category: 'Accessoires',
    priceTnd: 42,
    badge: 'Authentique',
    description:
      'Pochette traditionnelle brodée de motifs géométriques avec pompons colorés en soie et petits détails dorés.',
    image: img('acc-traditionnel.jpg'),
    inStock: true,
  },
  {
    id: 'prod-6',
    name: 'Porte-Monnaie Pompons & Laiton',
    category: 'Accessoires',
    priceTnd: 26,
    badge: 'Idée cadeau',
    description:
      'Petit étui artisanal orné de pompons faits main et d’une breloque traditionnelle, parfait à glisser dans votre couffin.',
    image: img('acc-traditionnel.jpg'),
    inStock: true,
  },
  {
    id: 'prod-7',
    name: 'Duo Pinces Marguerite Perle',
    category: 'Accessoires',
    priceTnd: 22,
    badge: 'Mignon ✨',
    description:
      'Lot de pinces à cheveux pastel ornées de marguerites nacrées pour illuminer vos coiffures de tous les jours.',
    image: img('acc-moderne.jpg'),
    inStock: true,
  },
  {
    id: 'prod-8',
    name: 'Bijou Téléphone & Bracelet Daisy',
    category: 'Accessoires',
    priceTnd: 29,
    badge: 'Tendance',
    description:
      'Ensemble moderne composé d’une dragonne perlée fleurs et d’un bracelet assorti, montés à la main dans notre atelier.',
    image: img('acc-moderne.jpg'),
    inStock: true,
  },
];

/** Anciennes catégories (avant la réorganisation de la boutique). */
const LEGACY_CATEGORIES: Record<string, ProductCategory> = {
  'Sacs Traditionnels': 'Couffins',
  'Sacs en Crochet': 'Sacs en Crochet',
  'Accessoires Traditionnels': 'Accessoires',
  'Accessoires Modernes': 'Accessoires',
};

/** Garantit que le catalogue enregistré reste compatible avec les catégories actuelles. */
export function normalizeProduct(product: ProductItem): ProductItem {
  const legacy = LEGACY_CATEGORIES[product.category as string];
  const category = CATEGORIES.includes(product.category)
    ? product.category
    : (legacy ?? 'Accessoires');
  const sizes = Array.isArray(product.sizes)
    ? product.sizes
        .filter((size) => size && typeof size.label === 'string')
        .map((size, index) => ({
          id: size.id || `size-${index + 1}`,
          label: size.label,
          priceTnd: Math.max(1, Number(size.priceTnd) || 1),
        }))
    : undefined;

  return {
    ...product,
    category,
    priceTnd: Math.max(1, Number(product.priceTnd) || 1),
    image: product.image || img('sac-traditionnel.jpg'),
    inStock: product.inStock !== false,
    description: product.description ?? '',
    sizes:
      Boolean(legacy) && category === 'Couffins' && (!sizes || sizes.length === 0)
        ? defaultCouffinSizes(Math.max(1, Number(product.priceTnd) || 1))
        : sizes,
  };
}

export function normalizeProducts(products: ProductItem[]): ProductItem[] {
  return products.map(normalizeProduct);
}

export function productMinPrice(product: ProductItem): number {
  if (!product.sizes || product.sizes.length === 0) return product.priceTnd;
  return Math.min(...product.sizes.map((size) => size.priceTnd));
}
