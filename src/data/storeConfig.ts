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
  /** Remplacez par votre vrai numéro WhatsApp (format international sans +) */
  whatsappNumber: '21600000000',
  instagramHandle: '@daisy.accessories.tn',
  instagramUrl: 'https://instagram.com/',
  email: 'contact@daisy-accessories.example',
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
