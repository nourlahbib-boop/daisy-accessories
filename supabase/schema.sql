-- ============================================================================
--  DAISY ACCESSORIES — base de données du catalogue
--  À exécuter une seule fois dans Supabase : Dashboard > SQL Editor > New query
--
--  Compte administrateur unique : 42dbe2e3-094c-482d-bbe7-dc15b7c0a9dd
--  (nour.lahbib@utctunisie.com — identifiant technique, pas un secret)
--  Seul ce compte peut écrire le catalogue, envoyer des photos et lire les
--  commandes / visiteurs. Si le compte change : Authentication > Users,
--  copier le nouvel « User UID » et le remplacer partout ci-dessous.
-- ============================================================================

-- 1) Catalogue ---------------------------------------------------------------
create table if not exists public.products (
  id text primary key,
  name text not null,
  category text not null,
  price_tnd numeric(10, 2) not null default 0,
  description text not null default '',
  badge text,
  image text not null default '',
  in_stock boolean not null default true,
  sizes jsonb not null default '[]'::jsonb,
  position integer not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.products enable row level security;

drop policy if exists "catalogue lecture publique" on public.products;
create policy "catalogue lecture publique"
  on public.products for select
  to anon, authenticated
  using (true);

drop policy if exists "catalogue ecriture admin" on public.products;
create policy "catalogue ecriture admin"
  on public.products for all
  to authenticated
  using (auth.uid() = '42dbe2e3-094c-482d-bbe7-dc15b7c0a9dd')
  with check (auth.uid() = '42dbe2e3-094c-482d-bbe7-dc15b7c0a9dd');

-- 2) Commandes ---------------------------------------------------------------
create table if not exists public.orders (
  id text primary key,
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null default '',
  phone text not null default '',
  city text not null default '',
  address text not null default '',
  notes text not null default '',
  items jsonb not null default '[]'::jsonb,
  total_tnd numeric(10, 2) not null default 0
);

alter table public.orders enable row level security;

drop policy if exists "commande insertion publique" on public.orders;
create policy "commande insertion publique"
  on public.orders for insert
  to anon, authenticated
  with check (true);

drop policy if exists "commande lecture admin" on public.orders;
create policy "commande lecture admin"
  on public.orders for select
  to authenticated
  using (auth.uid() = '42dbe2e3-094c-482d-bbe7-dc15b7c0a9dd');

-- 3) Visiteurs ---------------------------------------------------------------
create table if not exists public.visitors (
  id text primary key,
  full_name text not null,
  visited_at text not null default '',
  source text not null default 'bienvenue',
  detail text
);

alter table public.visitors enable row level security;

drop policy if exists "visiteur insertion publique" on public.visitors;
create policy "visiteur insertion publique"
  on public.visitors for insert
  to anon, authenticated
  with check (true);

drop policy if exists "visiteur lecture admin" on public.visitors;
create policy "visiteur lecture admin"
  on public.visitors for select
  to authenticated
  using (auth.uid() = '42dbe2e3-094c-482d-bbe7-dc15b7c0a9dd');

-- 4) Droits d'accès à l'API --------------------------------------------------
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;

grant insert on public.orders to anon, authenticated;
grant select on public.orders to authenticated;

grant insert on public.visitors to anon, authenticated;
grant select on public.visitors to authenticated;

-- 5) Stockage des photos -----------------------------------------------------
insert into storage.buckets (id, name, public)
values ('products', 'products', true)
on conflict (id) do nothing;

drop policy if exists "photos lecture publique" on storage.objects;
create policy "photos lecture publique"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'products');

drop policy if exists "photos ajout admin" on storage.objects;
create policy "photos ajout admin"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'products'
    and auth.uid() = '42dbe2e3-094c-482d-bbe7-dc15b7c0a9dd'
  );

drop policy if exists "photos mise a jour admin" on storage.objects;
create policy "photos mise a jour admin"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'products'
    and auth.uid() = '42dbe2e3-094c-482d-bbe7-dc15b7c0a9dd'
  )
  with check (
    bucket_id = 'products'
    and auth.uid() = '42dbe2e3-094c-482d-bbe7-dc15b7c0a9dd'
  );

drop policy if exists "photos suppression admin" on storage.objects;
create policy "photos suppression admin"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'products'
    and auth.uid() = '42dbe2e3-094c-482d-bbe7-dc15b7c0a9dd'
  );
