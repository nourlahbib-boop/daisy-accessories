/**
 * ============================================================================
 * CONFIGURATION DE LA BOUTIQUE — MODIFIEZ VOS COORDONNÉES ICI
 * ============================================================================
 */
export const STORE_CONFIG = {
  brandName: 'DAISY ACCESSORIES',
  founder: 'Besma Jerbi',
  subtitle: 'Par Besma Jerbi • Fait Main en Tunisie',
  tagline:
    'Sacs traditionnels, créations en crochet fleuri & accessoires modernes faits main avec douceur.',
  /** Numéro WhatsApp au format international sans + (Tunisie : 216 + numéro) */
  whatsappNumber: '21624616154',
  whatsappDisplay: '+216 24 616 154',
  instagramHandle: '@by_daisy08',
  instagramUrl: 'https://www.instagram.com/by_daisy08',
  facebookUrl: 'https://www.facebook.com/share/1DtRwjDa5d/',
  /** Laissez vide pour masquer l'e-mail dans le pied de page */
  email: '',
  city: 'Tunisie • Livraison partout',
  currency: 'DT',
  deliveryFeeTnd: 7,
  freeDeliveryThresholdTnd: 120,
  /**
   * Code d'accès à l'Espace Créatrice (Mode Éditeur).
   * Seul le condensat SHA-256 est enregistré ici, jamais le code en clair.
   * Code actuel : communiqué en privé à Besma Jerbi.
   * Pour changer de code : npm run hash-pin -- "nouveau-code" puis collez le résultat ici.
   */
  editorPinHash: '3eca79ac45d07e08bea8e799232767d8c8337a5626df8a70d55fc93ef40ccba8',
} as const;
