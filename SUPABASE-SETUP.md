# Activer le catalogue partagé (Supabase)

Objectif : que les modifications de Besma soient visibles **par toutes les clientes, sur tous les
téléphones**, avec les photos hébergées en ligne et une connexion sécurisée.

Tout est gratuit (offre Supabase Free). Comptez 10 minutes.

## 1. Créer le compte et le projet

1. Allez sur **https://supabase.com** → *Start your project* → créez un compte (GitHub ou e-mail).
2. Cliquez sur **New project**.
   - **Name** : `daisy-accessories`
   - **Database Password** : cliquez sur *Generate a password* et **copiez-le quelque part**.
   - **Region** : `Europe (Frankfurt)` ou `Europe (Paris)`.
3. Attendez ~2 minutes que le projet soit prêt.

## 2. Créer les tables

1. Dans le menu de gauche : **SQL Editor** → **New query**.
2. Ouvrez le fichier [`supabase/schema.sql`](supabase/schema.sql), copiez **tout** son contenu,
   collez-le dans l'éditeur.
3. Cliquez sur **Run** (ou `Ctrl + Entrée`).
4. Vérifiez dans **Table Editor** que les tables `products`, `orders` et `visitors` existent, et
   dans **Storage** que le bucket `products` existe.

## 3. Créer le compte de Besma

1. **Authentication** → **Users** → **Add user** → **Create new user**.
   - **Email** : l'e-mail de Besma (celui qu'elle utilisera pour se connecter).
   - **Password** : un mot de passe solide (8 caractères minimum, éviter `24616154`).
   - Cochez **Auto Confirm User**.
2. **Authentication** → **Providers** → **Email** : désactivez **Enable sign ups**
   (personne d'autre ne doit pouvoir créer un compte).

## 4. Récupérer les deux clés

**Project Settings** (roue dentée) → **API** :

- **Project URL** : `https://xxxxxxxx.supabase.co`
- **anon / public key** : la longue clé qui commence par `eyJ...`

⚠️ Ne jamais utiliser ni partager la clé **`service_role`** (elle donne tous les droits).

Envoyez-moi ces **deux valeurs** (elles sont publiques, protégées par les règles RLS) :

```
VITE_SUPABASE_URL=https://xxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

## 5. Ce que je fais ensuite

- Je renseigne les variables dans le déploiement.
- Je publie la nouvelle version.
- Je teste : catalogue visible, connexion de Besma, modification d'un prix depuis un appareil,
  vérification depuis un autre appareil, envoi d'une photo.

## Ensuite, au quotidien

- **Espace Besma** → e-mail + mot de passe → l'atelier s'ouvre (la session reste active).
- Toute modification est enregistrée en ligne et visible immédiatement par les clientes.
- Les photos sont envoyées dans le stockage Supabase.
- Les commandes et les visiteurs sont enregistrés dans la base, visibles uniquement par Besma.

## Sans Supabase

Le site continue de fonctionner avec le catalogue local (dans le navigateur), comme aujourd'hui :
c'est le mode de secours tant que les deux variables ne sont pas renseignées.
