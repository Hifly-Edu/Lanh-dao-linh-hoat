-- Lãnh đạo Linh hoạt · bảng dữ liệu và phân quyền trên Supabase.
-- Dán toàn bộ file vào SQL Editor rồi bấm Run (chạy một lần).
-- File này không chứa mật khẩu.

create extension if not exists pgcrypto with schema extensions;

create table public.profiles (
  id          uuid primary key references auth.users on delete cascade,
  username    text not null,
  role        text not null default 'student' check (role in ('student','trainer')),
  must_change boolean not null default true
);

create table public.user_data (
  user_id    uuid primary key references public.profiles(id) on delete cascade,
  data       jsonb not null check (pg_column_size(data) < 1000000),
  updated_at timestamptz not null default now()
);

-- Đã đổi mật khẩu lần đầu chưa
create function public.is_ready() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and not must_change);
$$;

create function public.is_trainer() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'trainer' and not must_change);
$$;

alter table public.profiles  enable row level security;
alter table public.user_data enable row level security;

revoke all on public.profiles, public.user_data from anon, authenticated;
grant select on public.profiles to authenticated;
grant select, insert, update on public.user_data to authenticated;

create policy "xem ho so" on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_trainer());

create policy "xem du lieu" on public.user_data for select to authenticated
  using ((user_id = auth.uid() and public.is_ready()) or public.is_trainer());
create policy "them du lieu cua minh" on public.user_data for insert to authenticated
  with check (user_id = auth.uid() and public.is_ready());
create policy "sua du lieu cua minh" on public.user_data for update to authenticated
  using (user_id = auth.uid() and public.is_ready())
  with check (user_id = auth.uid() and public.is_ready());

-- Học viên đổi mật khẩu xong thì mới mở phần lưu dữ liệu
create function public.on_password_changed() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  update public.profiles set must_change = false where id = new.id;
  return new;
end $$;

create trigger ldlh_password_changed
  after update of encrypted_password on auth.users
  for each row when (old.encrypted_password is distinct from new.encrypted_password)
  execute function public.on_password_changed();
