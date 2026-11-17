-- =====================================================================
--  BBKORT – MIGRACJA 5: karta kolekcjonerska – zdjęcie zawodnika
--  (wgrywa gracz, zatwierdza admin). Bezpieczna do wielokrotnego uruchomienia.
-- =====================================================================

alter table public.profiles add column if not exists photo_url text;       -- zatwierdzone zdjęcie na karcie
alter table public.profiles add column if not exists photo_pending text;   -- czeka na akceptację admina

-- Publiczny magazyn zdjęć: każdy czyta, zalogowany wgrywa tylko do swojego folderu (avatars/<id gracza>/...)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 1048576, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 1048576;

drop policy if exists "avatars read" on storage.objects;
create policy "avatars read" on storage.objects for select using (bucket_id = 'avatars');
drop policy if exists "avatars insert own" on storage.objects;
create policy "avatars insert own" on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "avatars update own" on storage.objects;
create policy "avatars update own" on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "avatars delete own" on storage.objects;
create policy "avatars delete own" on storage.objects for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

-- Gracz zgłasza zdjęcie do karty (adres musi wskazywać jego własny folder w magazynie)
create or replace function public.set_photo(p_url text)
returns void language plpgsql security definer set search_path = public as $$
declare me public.profiles;
begin
  me := public.bb_me();
  if p_url is null or p_url = '' then
    update public.profiles set photo_url = null, photo_pending = null where id = me.id;
    return;
  end if;
  if position('/storage/v1/object/public/avatars/' || me.id::text || '/' in p_url) = 0 or left(p_url, 8) <> 'https://' then
    raise exception 'err_bad_photo';
  end if;
  if me.is_admin or me.is_moderator then
    update public.profiles set photo_url = p_url, photo_pending = null where id = me.id;
  else
    update public.profiles set photo_pending = p_url where id = me.id;
    perform public.bb_notify_staff('photo_review', jsonb_build_object('nick', me.nick), 'admin');
  end if;
end $$;

-- Admin / sędzia akceptuje albo odrzuca zdjęcie
create or replace function public.review_photo(p_player uuid, p_approve boolean)
returns void language plpgsql security definer set search_path = public as $$
begin
  perform public.bb_require_staff();
  if p_approve then
    update public.profiles set photo_url = photo_pending, photo_pending = null where id = p_player and photo_pending is not null;
  else
    update public.profiles set photo_pending = null where id = p_player;
  end if;
  perform public.bb_notify(p_player, case when p_approve then 'photo_approved' else 'photo_rejected' end, '{}'::jsonb, 'player/me');
end $$;

select 'BBKORT migracja 5 OK' as wynik;
