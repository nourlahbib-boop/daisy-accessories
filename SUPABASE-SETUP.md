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

## 4. Les clés (déjà fait)

Le site est configuré dans [`.env.production`](.env.production) :

- **Project URL** : `https://lgfrdyktzkmwnxxpejms.supabase.co`
- **clé « publishable »** : commence par `sb_publishable_...`

⚠️ **Ne jamais** utiliser la clé **`sb_secret_...`** (ou `service_role`) dans le site : elle donne
tous les droits et serait visible par n'importe qui. La clé publique suffit.

Pour changer de projet : remplacer ces deux lignes puis republier.

## 5. Renforcer la sécurité (à faire une fois)

1. **Authentication → Sign In / Providers → Email** : désactivez **Allow new users to sign up**.
2. **SQL Editor** → exécutez [`supabase/restrict-admin.sql`](supabase/restrict-admin.sql) :
   cela réserve la modification du catalogue, l'envoi des photos et la lecture des commandes /
   visiteurs au seul compte de Besma (identifiant `42dbe2e3-…`). Même si quelqu'un créait un
   compte, il ne pourrait rien modifier ni rien lire.

## Ensuite, au quotidien

- **Espace Besma** → e-mail + mot de passe → l'atelier s'ouvre (la session reste active).
- Toute modification est enregistrée en ligne et visible immédiatement par les clientes.
- Les photos sont envoyées dans le stockage Supabase.
- Les commandes et les visiteurs sont enregistrés dans la base, visibles uniquement par Besma.

## Sans Supabase

Le site continue de fonctionner avec le catalogue local (dans le navigateur) : c'est le mode de
secours si les deux variables ne sont pas renseignées.
