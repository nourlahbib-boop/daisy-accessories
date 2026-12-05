-- ============================================================================
--  DAISY ACCESSORIES — renforcement de la sécurité (à exécuter une fois)
--  Supabase > SQL Editor > New query > coller > Run
--
--  But : même si quelqu'un créait un compte, il ne pourrait ni modifier le
--  catalogue, ni envoyer des photos, ni lire les commandes / visiteurs.
--  Seul le compte de Besma (UID ci-dessous) y a accès.
-- ============================================================================

-- 1) Catalogue : écriture réservée à Besma -----------------------------------
drop policy if exists "catalogue ecriture admin" on public.products;
create policy "catalogue ecriture admin"
  on public.products for all
  to authenticated
  using (auth.uid() = '42dbe2e3-094c-482d-bbe7-dc15b7c0a9dd')
  with check (auth.uid() = '42dbe2e3-094c-482d-bbe7-dc15b7c0a9dd');

-- 2) Commandes : lecture réservée à Besma ------------------------------------
drop policy if exists "commande lecture admin" on public.orders;
create policy "commande lecture admin"
  on public.orders for select
  to authenticated
  using (auth.uid() = '42dbe2e3-094c-482d-bbe7-dc15b7c0a9dd');

-- 3) Visiteurs : lecture réservée à Besma ------------------------------------
drop policy if exists "visiteur lecture admin" on public.visitors;
create policy "visiteur lecture admin"
  on public.visitors for select
  to authenticated
  using (auth.uid() = '42dbe2e3-094c-482d-bbe7-dc15b7c0a9dd');

-- 4) Photos : écriture réservée à Besma --------------------------------------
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

-- 5) Nettoyage de la ligne de test créée pendant la vérification -------------
delete from public.visitors where id = 'test-technique-a-ignorer';
