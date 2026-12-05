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

Le bouton **Espace Besma** (en haut à droite) ou **Espace Créatrice** (pied de page) ouvre l'atelier :

- en mode partagé (Supabase) : **code d'accès** à 8 chiffres ;
- en mode local : **code d'accès** à 8 chiffres également.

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

## Catalogue partagé (Supabase)

Le site fonctionne en **deux modes** :

1. **Mode local** (par défaut) — le catalogue et les photos restent dans le navigateur de Besma.
   C'est le mode de secours tant que Supabase n'est pas configuré.
2. **Mode partagé** — dès que `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` sont définis, le
   catalogue et les photos sont enregistrés **en ligne** : toute modification de Besma est visible
   immédiatement par toutes les clientes, sur tous les appareils. La connexion se fait par
   **e-mail + mot de passe** (Supabase Auth), et les commandes / visiteurs sont centralisés.

La procédure complète (création du projet, tables, compte de Besma, clés) est décrite dans
[`SUPABASE-SETUP.md`](SUPABASE-SETUP.md). Le schéma SQL est dans
[`supabase/schema.sql`](supabase/schema.sql).

> ⚠️ La clé `VITE_SUPABASE_ANON_KEY` est **publique** (elle est intégrée au site) : la sécurité
> repose sur les règles RLS du schéma SQL et sur la désactivation des inscriptions publiques.
> Ne jamais publier la clé `service_role`.

## Développement

```bash
npm install
npm run dev
npm run build
npm run lint
```

Le site se reconstruit et se republie automatiquement à chaque mise à jour du dépôt.
