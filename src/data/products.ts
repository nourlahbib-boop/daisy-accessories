export type ProductCategory =
  | 'Sacs Traditionnels'
  | 'Sacs en Crochet'
  | 'Accessoires Traditionnels'
  | 'Accessoires Modernes';

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  priceTnd: number;
  description: string;
  badge?: string;
  image: string;
  inStock: boolean;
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
  'Sacs Traditionnels',
  'Sacs en Crochet',
  'Accessoires Traditionnels',
  'Accessoires Modernes',
];

const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-1',
    name: 'Couffin Kairouan Terracotta',
    category: 'Sacs Traditionnels',
    priceTnd: 78,
    badge: 'Best-seller',
    description:
      'Panier traditionnel tressé à la main en feuilles de palmier naturelles avec anses en cuir terracotta et motifs tissés.',
    image: img('sac-traditionnel.jpg'),
    inStock: true,
  },
  {
    id: 'prod-2',
    name: 'Cabas Berbère Soleil',
    category: 'Sacs Traditionnels',
    priceTnd: 85,
    badge: 'Fait main',
    description:
      'Grand sac artisanal léger et solide, idéal pour la plage, les sorties d’été ou le marché avec finitions cousues main.',
    image: img('sac-traditionnel.jpg'),
    inStock: true,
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
    category: 'Accessoires Traditionnels',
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
    category: 'Accessoires Traditionnels',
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
    category: 'Accessoires Modernes',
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
    category: 'Accessoires Modernes',
    priceTnd: 29,
    badge: 'Tendance',
    description:
      'Ensemble moderne composé d’une dragonne perlée fleurs et d’un bracelet assorti, montés à la main dans notre atelier.',
    image: img('acc-moderne.jpg'),
    inStock: true,
  },
];
