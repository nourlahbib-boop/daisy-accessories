import { useEffect, useRef, useState } from 'react';
import { AboutAndFooter } from './components/AboutAndFooter';
import { AtelierEditorModal } from './components/AtelierEditorModal';
import { CatalogSection } from './components/CatalogSection';
import { EditorGateModal } from './components/EditorGateModal';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PanierDrawer, type CartItem } from './components/PanierDrawer';
import { WelcomeModal } from './components/WelcomeModal';
import {
  INITIAL_PRODUCTS,
  type OrderRecord,
  type ProductItem,
  type VisitorEntry,
} from './data/products';
import { grantEditorAccess, hasEditorAccess, revokeEditorAccess } from './lib/editorAccess';

const STORAGE_KEYS = {
  products: 'daisy_products_v1',
  cart: 'daisy_cart_v1',
  visitors: 'daisy_visitors_v1',
  orders: 'daisy_orders_v1',
  visitorSession: 'daisy_current_visitor_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const [products, setProducts] = useState<ProductItem[]>(() =>
    readStorage(STORAGE_KEYS.products, INITIAL_PRODUCTS),
  );
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [visitors, setVisitors] = useState<VisitorEntry[]>(() =>
    readStorage(STORAGE_KEYS.visitors, []),
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage(STORAGE_KEYS.orders, []),
  );
  const [visitorName, setVisitorName] = useState<string | null>(() =>
    localStorage.getItem(STORAGE_KEYS.visitorSession),
  );
  const [showWelcome, setShowWelcome] = useState(() => {
    return !localStorage.getItem(STORAGE_KEYS.visitorSession);
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isGateOpen, setIsGateOpen] = useState(false);
  const [editorUnlocked, setEditorUnlocked] = useState(() => hasEditorAccess());
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.visitors, JSON.stringify(visitors));
  }, [visitors]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  const persistTimer = useRef<number | null>(null);

  const commitProducts = (next: ProductItem[]) => {
    setProducts(next);
    if (persistTimer.current !== null) {
      window.clearTimeout(persistTimer.current);
    }
    persistTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(next));
        setStorageError('');
      } catch {
        setStorageError(
          "Mémoire du navigateur pleine : la dernière modification n'a pas pu être enregistrée. Utilisez une photo plus légère, ou téléchargez une sauvegarde depuis l'Espace Créatrice.",
        );
      }
    }, 400);
  };

  const handleRegisterVisitor = (fullName: string) => {
    localStorage.setItem(STORAGE_KEYS.visitorSession, fullName);
    setVisitorName(fullName);
    setShowWelcome(false);
    setVisitors((prev) => [
      {
        id: `vis-${Date.now()}`,
        fullName,
        visitedAt: new Date().toLocaleString('fr-FR'),
        source: 'bienvenue',
      },
      ...prev,
    ]);
  };

  const handleAddToCart = (product: ProductItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i,
        )
        .filter((i) => i.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const handleOrderSubmitted = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setVisitors((prev) => [
      {
        id: `vis-${Date.now()}`,
        fullName: order.fullName,
        visitedAt: order.createdAt,
        source: 'commande',
        detail: `${order.city} • ${order.phone}`,
      },
      ...prev,
    ]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotalTnd = cart.reduce(
    (sum, item) => sum + item.product.priceTnd * item.quantity,
    0,
  );

  const handleOpenEditor = () => {
    if (editorUnlocked || hasEditorAccess()) {
      setEditorUnlocked(true);
      setIsEditorOpen(true);
      return;
    }
    setIsGateOpen(true);
  };

  const handleUnlocked = (remember: boolean) => {
    grantEditorAccess(remember);
    setEditorUnlocked(true);
    setIsGateOpen(false);
    setIsEditorOpen(true);
  };

  const handleLockEditor = () => {
    revokeEditorAccess();
    setEditorUnlocked(false);
    setIsEditorOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#241E1C]">
      <Navbar
        cartCount={cartCount}
        cartTotalTnd={cartTotalTnd}
        visitorName={visitorName}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenEditor={handleOpenEditor}
      />

      <main>
        <HeroSection onOpenCart={() => setIsCartOpen(true)} />
        <CatalogSection products={products} onAddToCart={handleAddToCart} />
        <AboutAndFooter onOpenEditor={handleOpenEditor} />
      </main>

      {showWelcome && (
        <WelcomeModal
          onRegisterVisitor={handleRegisterVisitor}
          onDismiss={() => setShowWelcome(false)}
        />
      )}

      <PanierDrawer
        isOpen={isCartOpen}
        items={cart}
        defaultFullName={visitorName ?? ''}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onOrderSubmitted={handleOrderSubmitted}
      />

      <AtelierEditorModal
        isOpen={isEditorOpen}
        products={products}
        visitors={visitors}
        orders={orders}
        onClose={() => setIsEditorOpen(false)}
        onLock={handleLockEditor}
        onUpdateProduct={(updated) =>
          commitProducts(
            products.map((item) => (item.id === updated.id ? updated : item)),
          )
        }
        onAddProduct={(created) => commitProducts([created, ...products])}
        onDeleteProduct={(id) =>
          commitProducts(products.filter((item) => item.id !== id))
        }
        onResetCatalog={() => commitProducts(INITIAL_PRODUCTS)}
        onImportProducts={(imported) => commitProducts(imported)}
      />

      <EditorGateModal
        isOpen={isGateOpen}
        onClose={() => setIsGateOpen(false)}
        onUnlocked={handleUnlocked}
      />

      {storageError && (
        <div className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900 shadow-lg">
          {storageError}
          <button
            type="button"
            onClick={() => setStorageError('')}
            className="ml-3 font-bold underline"
          >
            Fermer
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
