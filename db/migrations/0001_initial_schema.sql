create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  created_at timestamptz not null default now()
);

create table templates (
  id text primary key,
  name text not null,
  category text not null,
  preview_image text,
  is_premium boolean not null default false
);

create table cvs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  title text not null,
  language text not null check (language in ('mn', 'en')),
  template_id text not null references templates(id),
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  cv_id uuid not null references cvs(id) on delete cascade,
  status text not null check (status in ('draft', 'pending', 'paid', 'failed', 'refunded')),
  amount integer not null,
  currency text not null check (currency in ('MNT', 'USD')),
  provider text not null,
  provider_payment_id text,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);

create table entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  cv_id uuid not null references cvs(id) on delete cascade,
  type text not null check (type in ('single_pdf_download', 'premium_template')),
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

create table exports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  cv_id uuid not null references cvs(id) on delete cascade,
  order_id uuid references orders(id),
  file_url text,
  format text not null,
  status text not null,
  created_at timestamptz not null default now()
);

alter table profiles enable row level security;
alter table cvs enable row level security;
alter table orders enable row level security;
alter table entitlements enable row level security;
alter table exports enable row level security;

create policy "Users can read own profile"
  on profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = id);

create policy "Users can read own CVs"
  on cvs for select
  using (auth.uid() = user_id);

create policy "Users can create own CVs"
  on cvs for insert
  with check (auth.uid() = user_id);

create policy "Users can update own CVs"
  on cvs for update
  using (auth.uid() = user_id);

create policy "Users can delete own CVs"
  on cvs for delete
  using (auth.uid() = user_id);

create policy "Users can read own orders"
  on orders for select
  using (auth.uid() = user_id);

create policy "Users can read own entitlements"
  on entitlements for select
  using (auth.uid() = user_id);

create policy "Users can read own exports"
  on exports for select
  using (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.email, '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
