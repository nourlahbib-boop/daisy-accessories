import type { CartItem } from '../components/PanierDrawer';
import type {
  OrderRecord,
  ProductCategory,
  ProductItem,
  ProductSize,
  VisitorEntry,
} from '../data/products';
import { normalizeProduct } from '../data/products';
import { supabase } from './supabase';

interface ProductRow {
  id: string;
  name: string;
  category: string;
  price_tnd: number | string;
  description: string | null;
  badge: string | null;
  image: string | null;
  in_stock: boolean | null;
  sizes: ProductSize[] | null;
  position: number | null;
}

function fromRow(row: ProductRow): ProductItem {
  return normalizeProduct({
    id: row.id,
    name: row.name,
    category: row.category as ProductCategory,
    priceTnd: Number(row.price_tnd) || 1,
    description: row.description ?? '',
    badge: row.badge ?? undefined,
    image: row.image ?? '',
    inStock: row.in_stock !== false,
    sizes: Array.isArray(row.sizes) ? row.sizes : undefined,
  });
}

function toRow(product: ProductItem, position: number) {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    price_tnd: product.priceTnd,
    description: product.description,
    badge: product.badge ?? null,
    image: product.image,
    in_stock: product.inStock,
    sizes: product.sizes ?? [],
    position,
    updated_at: new Date().toISOString(),
  };
}

export async function loadRemoteProducts(): Promise<ProductItem[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('position', { ascending: true });

  if (error || !data) {
    console.error('Chargement du catalogue impossible :', error?.message);
    return null;
  }
  return (data as ProductRow[]).map(fromRow);
}

/** Enregistre tout le catalogue (ajout, mise à jour et suppression). */
export async function saveRemoteCatalog(products: ProductItem[]): Promise<boolean> {
  if (!supabase) return false;
  const rows = products.map((product, index) => toRow(product, index));

  const { error } = await supabase.from('products').upsert(rows, { onConflict: 'id' });
  if (error) {
    console.error('Enregistrement du catalogue impossible :', error.message);
    return false;
  }

  const ids = products.map((product) => product.id);
  const { data: existing } = await supabase.from('products').select('id');
  const stale = (existing ?? [])
    .map((row) => (row as { id: string }).id)
    .filter((id) => !ids.includes(id));

  if (stale.length > 0) {
    const { error: deleteError } = await supabase.from('products').delete().in('id', stale);
    if (deleteError) console.error('Suppression impossible :', deleteError.message);
  }
  return true;
}

/** Envoie une photo dans le stockage Supabase et renvoie son adresse publique. */
export async function uploadProductPhoto(dataUrl: string): Promise<string> {
  if (!supabase) throw new Error('Stockage en ligne non configuré.');

  const response = await fetch(dataUrl);
  const blob = await response.blob();
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;

  const { error } = await supabase.storage
    .from('products')
    .upload(path, blob, { contentType: 'image/jpeg', upsert: false });

  if (error) throw new Error(`Envoi de la photo impossible : ${error.message}`);

  const { data } = supabase.storage.from('products').getPublicUrl(path);
  return data.publicUrl;
}

export async function saveRemoteOrder(order: OrderRecord, items: CartItem[]): Promise<void> {
  if (!supabase) return;
  const { error } = await supabase.from('orders').insert({
    id: order.id,
    created_at: new Date().toISOString(),
    full_name: order.fullName,
    email: order.email,
    phone: order.phone,
    city: order.city,
    address: order.address,
    notes: order.notes,
    items: items.map((item) => ({
      name: item.product.name,
      size: item.sizeLabel ?? null,
      quantity: item.quantity,
      unitPriceTnd: item.unitPriceTnd,
    })),
    total_tnd: order.totalTnd,
  });
  if (error) console.error('Commande non enregistrée :', error.message);
}

export async function saveRemoteVisitor(visitor: VisitorEntry): Promise<void> {
  if (!supabase) return;
  const { error } = await supabase.from('visitors').insert({
    id: visitor.id,
    full_name: visitor.fullName,
    visited_at: visitor.visitedAt,
    source: visitor.source,
    detail: visitor.detail ?? null,
  });
  if (error) console.error('Visiteur non enregistré :', error.message);
}

export async function loadRemoteOrders(): Promise<OrderRecord[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);
  if (error || !data) return [];
  return data.map((row) => {
    const record = row as Record<string, unknown>;
    return {
      id: String(record.id),
      createdAt: new Date(String(record.created_at)).toLocaleString('fr-FR'),
      fullName: String(record.full_name ?? ''),
      email: String(record.email ?? ''),
      phone: String(record.phone ?? ''),
      city: String(record.city ?? ''),
      address: String(record.address ?? ''),
      notes: String(record.notes ?? ''),
      itemsSummary: Array.isArray(record.items)
        ? (record.items as Array<Record<string, unknown>>)
            .map((item) => {
              const size = item.size ? ` (${item.size})` : '';
              return `${item.name}${size} (x${item.quantity})`;
            })
            .join(', ')
        : '',
      totalTnd: Number(record.total_tnd) || 0,
    };
  });
}

export async function loadRemoteVisitors(): Promise<VisitorEntry[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('visitors')
    .select('*')
    .order('visited_at', { ascending: false })
    .limit(300);
  if (error || !data) return [];
  return data.map((row) => {
    const record = row as Record<string, unknown>;
    return {
      id: String(record.id),
      fullName: String(record.full_name ?? ''),
      visitedAt: String(record.visited_at ?? ''),
      source: (record.source === 'commande' ? 'commande' : 'bienvenue') as VisitorEntry['source'],
      detail: record.detail ? String(record.detail) : undefined,
    };
  });
}

/** Adresse interne du compte créatrice (jamais utilisée pour recevoir des e-mails). */
const EDITOR_EMAIL = 'atelier@daisy-accessories.app';

export async function signInEditorCode(code: string): Promise<string | null> {
  if (!supabase) return 'Connexion en ligne non configurée.';
  const { error } = await supabase.auth.signInWithPassword({
    email: EDITOR_EMAIL,
    password: code,
  });
  return error ? error.message : null;
}

export async function signOutEditor(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function hasEditorSession(): Promise<boolean> {
  if (!supabase) return false;
  const { data } = await supabase.auth.getSession();
  return Boolean(data.session);
}
