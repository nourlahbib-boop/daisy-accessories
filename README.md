# DAISY ACCESSORIES — par Besma Jerbi

Boutique en ligne (React + Vite + Tailwind CSS) des créations faites main de Besma :
couffins, sacs en crochet, accessoires, portes-clés, sebhas et machmoums en ambre.

## Catégories de la boutique

- **Couffins** — avec 3 tailles et un prix par taille : `20 × 15 cm`, `25 × 18 cm`, `30 × 20 cm`
- **Sacs en Crochet**
- **Accessoires**
- **Portes-clés**
- **Sebha Ambre**
- **Machmoum Ambre**

## Espace Créatrice (Mode Éditeur)

Le bouton **Espace Besma** (en haut à droite) ou **Espace Créatrice** (pied de page) demande un code.
Une fois déverrouillé, il est possible de :

- modifier la photo, le nom, la catégorie, la description et le stock de chaque article ;
- gérer les **tailles et le prix de chaque taille** (bouton « Ajouter une taille ») ;
- ajouter ou supprimer des articles ;
- télécharger / importer une sauvegarde `.json` du catalogue ;
- consulter les visiteurs et les commandes enregistrés dans ce navigateur ;
- verrouiller l'accès avec le bouton **Verrouiller**.

### Changer le code d'accès

```bash
npm run hash-pin -- "nouveau-code"
```

Copiez le condensat obtenu dans `STORE_CONFIG.editorPinHash` (`src/data/storeConfig.ts`).
Le code lui-même n'est jamais enregistré dans le projet.

> ⚠️ Ce verrou est une protection d'usage, pas une sécurité forte : le site est statique et public.
> N'y mettez jamais de données sensibles (clients, mots de passe).

## Coordonnées

Modifiables dans `src/data/storeConfig.ts` : WhatsApp, Instagram, Facebook, e-mail,
frais de livraison et seuil de livraison gratuite.

## Limite actuelle (important)

Le catalogue modifié, les photos importées, les visiteurs et les commandes sont enregistrés dans le
**navigateur de la personne qui les saisit** (`localStorage`). Les modifications de Besma ne sont donc
pas visibles par les visiteurs d'autres appareils, et les visites ne remontent pas chez elle.

Pour un catalogue partagé et un vrai suivi des commandes, il faut brancher un petit backend
(Supabase, Formspree, Google Sheets…).

## Développement

```bash
npm install
npm run dev
npm run build
npm run lint
```

Le site se reconstruit et se republie automatiquement à chaque mise à jour du dépôt.
