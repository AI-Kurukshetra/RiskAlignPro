create extension if not exists "pgcrypto";

create table if not exists public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  advisor_id uuid not null references public.users (id) on delete cascade,
  name text not null,
  email text not null,
  age integer not null check (age >= 18),
  created_at timestamptz not null default now()
);

create table if not exists public.questionnaires (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  questionnaire_id uuid not null references public.questionnaires (id) on delete cascade,
  question_text text not null,
  weight numeric(6,2) not null default 1
);

create table if not exists public.responses (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients (id) on delete cascade,
  question_id uuid not null references public.questions (id) on delete cascade,
  answer_value integer not null check (answer_value between 1 and 5)
);

create table if not exists public.risk_profiles (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null unique references public.clients (id) on delete cascade,
  risk_score integer not null check (risk_score between 1 and 100),
  risk_category text not null check (risk_category in ('Conservative', 'Moderate', 'Growth', 'Aggressive')),
  created_at timestamptz not null default now()
);

create table if not exists public.portfolios (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null unique references public.clients (id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.holdings (
  id uuid primary key default gen_random_uuid(),
  portfolio_id uuid not null references public.portfolios (id) on delete cascade,
  ticker text not null,
  allocation_percent numeric(6,2) not null check (allocation_percent >= 0 and allocation_percent <= 100)
);

create table if not exists public.risk_analysis (
  id uuid primary key default gen_random_uuid(),
  portfolio_id uuid not null unique references public.portfolios (id) on delete cascade,
  volatility numeric(8,2) not null,
  risk_score integer not null check (risk_score between 1 and 100),
  diversification_score integer not null check (diversification_score between 0 and 100)
);

create table if not exists public.alignment_results (
  id uuid primary key default gen_random_uuid(),
  portfolio_id uuid not null unique references public.portfolios (id) on delete cascade,
  client_risk integer not null check (client_risk between 1 and 100),
  portfolio_risk integer not null check (portfolio_risk between 1 and 100),
  alignment_score integer not null check (alignment_score between 0 and 100),
  recommendation text not null
);

do $$
begin
  begin
    alter publication supabase_realtime add table public.clients;
  exception when duplicate_object then null;
  end;
  begin
    alter publication supabase_realtime add table public.responses;
  exception when duplicate_object then null;
  end;
  begin
    alter publication supabase_realtime add table public.risk_profiles;
  exception when duplicate_object then null;
  end;
  begin
    alter publication supabase_realtime add table public.portfolios;
  exception when duplicate_object then null;
  end;
  begin
    alter publication supabase_realtime add table public.holdings;
  exception when duplicate_object then null;
  end;
  begin
    alter publication supabase_realtime add table public.risk_analysis;
  exception when duplicate_object then null;
  end;
  begin
    alter publication supabase_realtime add table public.alignment_results;
  exception when duplicate_object then null;
  end;
end $$;

alter table public.users enable row level security;
alter table public.clients enable row level security;
alter table public.questionnaires enable row level security;
alter table public.questions enable row level security;
alter table public.responses enable row level security;
alter table public.risk_profiles enable row level security;
alter table public.portfolios enable row level security;
alter table public.holdings enable row level security;
alter table public.risk_analysis enable row level security;
alter table public.alignment_results enable row level security;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
as $$
begin
  insert into public.users (id, email)
  values (new.id, new.email)
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

create policy "users can view own profile"
on public.users
for select
using (auth.uid() = id);

create policy "users can manage own clients"
on public.clients
for all
using (auth.uid() = advisor_id)
with check (auth.uid() = advisor_id);

create policy "authenticated users can read questionnaires"
on public.questionnaires
for select
using (auth.role() = 'authenticated');

create policy "authenticated users can read questions"
on public.questions
for select
using (auth.role() = 'authenticated');

create policy "users can manage responses for their clients"
on public.responses
for all
using (
  exists (
    select 1
    from public.clients
    where public.clients.id = responses.client_id
      and public.clients.advisor_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.clients
    where public.clients.id = responses.client_id
      and public.clients.advisor_id = auth.uid()
  )
);

create policy "users can manage risk profiles for their clients"
on public.risk_profiles
for all
using (
  exists (
    select 1
    from public.clients
    where public.clients.id = risk_profiles.client_id
      and public.clients.advisor_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.clients
    where public.clients.id = risk_profiles.client_id
      and public.clients.advisor_id = auth.uid()
  )
);

create policy "users can manage portfolios for their clients"
on public.portfolios
for all
using (
  exists (
    select 1
    from public.clients
    where public.clients.id = portfolios.client_id
      and public.clients.advisor_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.clients
    where public.clients.id = portfolios.client_id
      and public.clients.advisor_id = auth.uid()
  )
);

create policy "users can manage holdings for their clients"
on public.holdings
for all
using (
  exists (
    select 1
    from public.portfolios
    join public.clients on public.clients.id = public.portfolios.client_id
    where public.portfolios.id = holdings.portfolio_id
      and public.clients.advisor_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.portfolios
    join public.clients on public.clients.id = public.portfolios.client_id
    where public.portfolios.id = holdings.portfolio_id
      and public.clients.advisor_id = auth.uid()
  )
);

create policy "users can manage analyses for their clients"
on public.risk_analysis
for all
using (
  exists (
    select 1
    from public.portfolios
    join public.clients on public.clients.id = public.portfolios.client_id
    where public.portfolios.id = risk_analysis.portfolio_id
      and public.clients.advisor_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.portfolios
    join public.clients on public.clients.id = public.portfolios.client_id
    where public.portfolios.id = risk_analysis.portfolio_id
      and public.clients.advisor_id = auth.uid()
  )
);

create policy "users can manage alignments for their clients"
on public.alignment_results
for all
using (
  exists (
    select 1
    from public.portfolios
    join public.clients on public.clients.id = public.portfolios.client_id
    where public.portfolios.id = alignment_results.portfolio_id
      and public.clients.advisor_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.portfolios
    join public.clients on public.clients.id = public.portfolios.client_id
    where public.portfolios.id = alignment_results.portfolio_id
      and public.clients.advisor_id = auth.uid()
  )
);

insert into public.questionnaires (id, title)
values ('00000000-0000-0000-0000-000000000001', 'Core Investor Risk Alignment Survey')
on conflict (id) do nothing;

insert into public.questions (questionnaire_id, question_text, weight)
values
  ('00000000-0000-0000-0000-000000000001', 'I can keep my portfolio invested for at least seven years without needing major withdrawals.', 1.20),
  ('00000000-0000-0000-0000-000000000001', 'Short-term declines of 15% to 20% would not cause me to abandon my investment plan.', 1.40),
  ('00000000-0000-0000-0000-000000000001', 'My primary goal is long-term growth rather than current income.', 1.10),
  ('00000000-0000-0000-0000-000000000001', 'I understand how diversified equity portfolios behave across market cycles.', 0.90),
  ('00000000-0000-0000-0000-000000000001', 'My overall financial situation allows me to accept higher risk in pursuit of higher returns.', 1.40)
on conflict do nothing;
