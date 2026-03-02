-- Kakebo App Supabase Schema

-- Users table (extends auth.users functionality)
create table if not exists users (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  pseudo text,
  pays text default 'France',
  devise text default 'EUR',
  objectif_epargne_mensuel numeric default 300,
  onboarding_completed boolean default false,
  created_at timestamptz default now()
);

alter table users enable row level security;
create policy "Users can view and update their own data" on users
  for all using (auth.uid() = id);

-- Months table
create table if not exists months (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade not null,
  annee integer not null,
  mois integer not null check (mois >= 1 and mois <= 12),
  revenus_prevus numeric default 0,
  created_at timestamptz default now(),
  unique(user_id, annee, mois)
);

alter table months enable row level security;
create policy "Users can view and update their own months" on months
  for all using (auth.uid() = user_id);

-- Categories table
create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade not null,
  nom text not null,
  type text check (type in ('fixe', 'variable', 'plaisir')) not null,
  couleur text not null,
  budget_mensuel numeric default 0,
  created_at timestamptz default now()
);

alter table categories enable row level security;
create policy "Users can view and update their own categories" on categories
  for all using (auth.uid() = user_id);

-- Transactions table
create table if not exists transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade not null,
  month_id uuid references months(id) on delete cascade not null,
  category_id uuid references categories(id) on delete set null,
  type text check (type in ('revenu', 'depense')) not null,
  montant numeric not null,
  date date not null,
  description text,
  moyen_paiement text check (moyen_paiement in ('carte', 'cash', 'virement')),
  created_at timestamptz default now()
);

alter table transactions enable row level security;
create policy "Users can view and update their own transactions" on transactions
  for all using (auth.uid() = user_id);

-- Goals table
create table if not exists goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade not null,
  nom text not null,
  montant_cible numeric not null,
  date_cible date,
  progression numeric default 0 check (progression >= 0 and progression <= 100),
  created_at timestamptz default now()
);

alter table goals enable row level security;
create policy "Users can view and update their own goals" on goals
  for all using (auth.uid() = user_id);

-- Enable realtime for tables
alter publication supabase_realtime add table users;
alter publication supabase_realtime add table transactions;
alter publication supabase_realtime add table goals;

-- Function to handle new user creation automatically
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to create a user record when an auth.user is created
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
