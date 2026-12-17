-- One profile per account, created automatically on sign-up.
create table public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  nombre     text not null check (char_length(nombre) between 1 and 80),
  role       text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now()
);

comment on table public.profiles is 'Public profile of each account. role decides access to the admin review pages.';

alter table public.profiles enable row level security;

-- Students see and edit only their own profile.
create policy "Read own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "Update own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Users may change their name, never their role.
revoke update on public.profiles from authenticated, anon;
grant update (nombre) on public.profiles to authenticated;

-- Create the profile when an account is created. Only the name comes from the
-- sign-up form; the role always starts as student.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, nombre)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'nombre'), ''), split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
