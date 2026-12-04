# DAISY ACCESSORIES — par Besma Jerbi

Boutique en ligne (React + Vite + Tailwind CSS) des sacs traditionnels, créations en crochet
et accessoires faits main. Site statique publié sur GitHub Pages :
**https://nourlahbib-boop.github.io/daisy-accessories/**

## Espace Créatrice (Mode Éditeur)

Le bouton **Espace Besma** (en haut à droite) ouvre une demande de code. Une fois le code saisi :

- modifier la photo, le nom, la catégorie, le prix (DT), la description et le stock de chaque article ;
- ajouter ou supprimer des articles ;
- télécharger / importer une sauvegarde `.json` du catalogue ;
- consulter les visiteurs et l'historique des commandes enregistrés dans ce navigateur ;
- bouton **Verrouiller** pour fermer l'accès.

### Changer le code d'accès

```bash
npm run hash-pin -- "nouveau-code"
```

Copiez le condensat obtenu dans `STORE_CONFIG.editorPinHash` (`src/data/storeConfig.ts`).
Le code lui-même n'est jamais stocké dans le dépôt.

> ⚠️ Ce verrou est une protection d'usage, pas une sécurité forte : le site est statique et public.
> Ne mettez jamais de données sensibles (clients, mots de passe) dans le code du site.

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

Le déploiement est automatique : chaque `git push` sur `main` reconstruit le site via
GitHub Actions (`.github/workflows/deploy.yml`).
