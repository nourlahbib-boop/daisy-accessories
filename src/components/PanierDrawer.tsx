import { useState } from 'react';
import { Check, Copy, MapPin, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { OrderRecord, ProductItem } from '../data/products';
import { STORE_CONFIG } from '../data/storeConfig';
import { TUNISIA_GOVERNORATES } from '../data/tunisia';

export interface CartItem {
  /** Identifiant unique de la ligne : article + taille choisie */
  key: string;
  product: ProductItem;
  quantity: number;
  sizeLabel?: string;
  unitPriceTnd: number;
}

interface PanierDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  defaultFullName: string;
  onClose: () => void;
  onUpdateQty: (itemKey: string, delta: number) => void;
  onRemoveItem: (itemKey: string) => void;
  onOrderSubmitted: (order: OrderRecord) => void;
}

export function PanierDrawer({
  isOpen,
  items,
  defaultFullName,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onOrderSubmitted,
}: PanierDrawerProps) {
  const [fullName, setFullName] = useState(defaultFullName);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [copiedOrder, setCopiedOrder] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, entry) => sum + entry.unitPriceTnd * entry.quantity, 0);
  const deliveryFee = items.length === 0 ? 0 : STORE_CONFIG.deliveryFeeTnd;
  const total = subtotal + deliveryFee;

  const buildOrderText = () => {
    const lines = items.map((i) => {
      const size = i.sizeLabel ? ` — ${i.sizeLabel}` : '';
      return `• ${i.product.name}${size} × ${i.quantity} = ${i.unitPriceTnd * i.quantity} ${STORE_CONFIG.currency}`;
    });
    return [
      `🌸 NOUVELLE COMMANDE — ${STORE_CONFIG.brandName}`,
      `────────────────────────`,
      ...lines,
      `Sous-total : ${subtotal} ${STORE_CONFIG.currency}`,
      `Livraison : ${deliveryFee} ${STORE_CONFIG.currency}`,
      `TOTAL À PAYER : ${total} ${STORE_CONFIG.currency}`,
      `────────────────────────`,
      `👤 Client(e) : ${fullName.trim()}`,
      `📧 Email : ${email.trim()}`,
      `📞 Téléphone : ${phone.trim()}`,
      `📍 Ville : ${city.trim()}`,
      `🏠 Adresse / Localisation : ${address.trim()}`,
      notes.trim() ? `📝 Note livreur : ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const recordOrder = () => {
    const summary = items
      .map((i) => `${i.product.name}${i.sizeLabel ? ` (${i.sizeLabel})` : ''} (x${i.quantity})`)
      .join(', ');
    onOrderSubmitted({
      id: `ord-${Date.now()}`,
      createdAt: new Date().toLocaleString('fr-FR'),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      address: address.trim(),
      notes: notes.trim(),
      itemsSummary: summary,
      totalTnd: total,
    });
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    recordOrder();
    const message = encodeURIComponent(buildOrderText());
    window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${message}`, '_blank', 'noreferrer');
  };

  const handleCopyForInstagram = async () => {
    if (items.length === 0 || !fullName.trim() || !phone.trim() || !city || !address.trim())
      return;
    recordOrder();
    try {
      await navigator.clipboard.writeText(buildOrderText());
    } catch {
      // Ignore clipboard failures in restricted environments
    }
    setCopiedOrder(true);
    window.setTimeout(() => setCopiedOrder(false), 2600);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#241E1C]/45 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-lg flex-col bg-[#FAF6F0] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5D8CA] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#B85032]" />
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#241E1C]">Mon Panier</h2>
              <p className="text-xs text-[#7D6A5E]">
                Livraison : {STORE_CONFIG.deliveryFeeTnd} {STORE_CONFIG.currency} partout en Tunisie
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le panier"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5D8CA] text-[#4A3B34] hover:bg-[#FAF6F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="rounded-3xl border border-[#E7DDD1] bg-white p-10 text-center">
              <p className="font-serif text-2xl font-bold text-[#241E1C]">
                Votre panier est vide 🌸
              </p>
              <p className="mt-2 text-sm text-[#6B5A50]">
                Ajoutez un couffin, un sac en crochet, une sebha en ambre ou un joli accessoire pour
                commencer.
              </p>
            </div>
          ) : (
            <>
              {/* Cart items list */}
              <div className="space-y-3">
                {items.map(({ key, product, quantity, sizeLabel, unitPriceTnd }) => (
                  <div
                    key={key}
                    className="flex items-center gap-3 rounded-2xl border border-[#E7DDD1] bg-white p-3"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-serif text-lg font-bold text-[#241E1C]">
                        {product.name}
                      </h3>
                      {sizeLabel && (
                        <p className="text-[11px] font-semibold text-[#6B7B5C]">
                          Taille : {sizeLabel}
                        </p>
                      )}
                      <p className="text-xs font-semibold text-[#B85032]">
                        {unitPriceTnd} {STORE_CONFIG.currency} × {quantity} ={' '}
                        <strong>
                          {unitPriceTnd * quantity} {STORE_CONFIG.currency}
                        </strong>
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(key, -1)}
                          aria-label="Diminuer la quantité"
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E2D6C8] text-[#4A3B34] hover:border-[#B85032]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-5 text-center text-xs font-bold">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(key, 1)}
                          aria-label="Augmenter la quantité"
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E2D6C8] text-[#4A3B34] hover:border-[#B85032]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(key)}
                      aria-label={`Supprimer ${product.name}`}
                      className="rounded-full p-2 text-[#9B877A] hover:bg-[#FAF6F0] hover:text-[#B85032]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Totals Summary */}
              <div className="rounded-2xl border border-[#E7DDD1] bg-white p-4 text-sm">
                <div className="flex justify-between text-[#6B5A50]">
                  <span>Sous-total articles</span>
                  <span>
                    {subtotal} {STORE_CONFIG.currency}
                  </span>
                </div>
                <div className="mt-1.5 flex justify-between text-[#6B5A50]">
                  <span>Frais de livraison</span>
                  <span>
                    {deliveryFee} {STORE_CONFIG.currency}
                  </span>
                </div>
                <div className="mt-3 flex justify-between border-t border-[#F0E6DA] pt-3 font-serif text-xl font-bold text-[#241E1C]">
                  <span>Total à payer</span>
                  <span className="text-[#B85032]">
                    {total} {STORE_CONFIG.currency}
                  </span>
                </div>
              </div>

              {/* Delivery Form for Deliverer */}
              <form onSubmit={handleWhatsAppSubmit} className="space-y-3 rounded-2xl border border-[#E7DDD1] bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#B85032] uppercase">
                  <MapPin className="h-4 w-4" />
                  <span>Vos coordonnées pour la livraison</span>
                </div>

                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nom et prénom *"
                  className="w-full rounded-xl border border-[#DFD2C4] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#B85032] focus:outline-none"
                />

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Adresse e-mail *"
                    className="w-full rounded-xl border border-[#DFD2C4] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#B85032] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Téléphone (ex: 20 123 456) *"
                    className="w-full rounded-xl border border-[#DFD2C4] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#B85032] focus:outline-none"
                  />
                </div>

                <select
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD2C4] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#B85032] focus:outline-none"
                >
                  <option value="">Choisir le gouvernorat *</option>
                  {TUNISIA_GOVERNORATES.map((gov) => (
                    <option key={gov} value={gov}>
                      {gov}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Adresse exacte / Localisation pour le livreur *"
                  className="w-full rounded-xl border border-[#DFD2C4] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#B85032] focus:outline-none"
                />

                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Note optionnelle (point de repère, couleur souhaitée...)"
                  className="w-full rounded-xl border border-[#DFD2C4] bg-[#FAF6F0]/60 px-3.5 py-2 text-sm focus:border-[#B85032] focus:outline-none"
                />

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B85032] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#9D4026]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Commander sur WhatsApp ({total} {STORE_CONFIG.currency})</span>
                </button>

                <button
                  type="button"
                  onClick={() => void handleCopyForInstagram()}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#D8C9BA] bg-white py-2.5 text-xs font-semibold text-[#4A3B34] transition hover:border-[#B85032] hover:text-[#B85032]"
                >
                  {copiedOrder ? <Check className="h-4 w-4 text-[#6B7B5C]" /> : <Copy className="h-4 w-4" />}
                  <span>
                    {copiedOrder
                      ? 'Commande copiée ! Collez-la en message Instagram 🌸'
                      : 'Copier la commande pour Instagram DM'}
                  </span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
