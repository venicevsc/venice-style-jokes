-- Likes belong to one caption (one post), not to the whole photo. Run once in the
-- Supabase SQL editor, before deploying the app code that uses it. Idempotent.

alter table public.likes
  add column if not exists caption_id bigint references public.captions(id) on delete cascade;

-- An older like was for the photo: keep it, attached to that photo's first caption.
update public.likes l
set caption_id = (select min(c.id) from public.captions c where c.photo_id = l.photo_id)
where l.caption_id is null;

-- One like per person per caption, so two captions on one photo can both be liked.
alter table public.likes drop constraint if exists likes_user_id_photo_id_key;
create unique index if not exists likes_user_caption_uniq on public.likes (user_id, caption_id);

-- Make the API see the new column right away.
notify pgrst, 'reload schema';
