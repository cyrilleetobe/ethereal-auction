-- Ethereal Auction Database Schema

create extension if not exists "uuid-ossp";

-- Table: items
create table public.items (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    description text,
    image_url text not null,
    creator_id uuid references auth.users(id) not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: auctions
create table public.auctions (
    id uuid default uuid_generate_v4() primary key,
    item_id uuid references public.items(id) not null,
    initial_price numeric not null constraint positive_price check (initial_price > 0),
    current_price numeric not null,
    start_time timestamp with time zone not null,
    end_time timestamp with time zone not null,
    status text not null default 'active' check (status in ('active', 'closed', 'cancelled')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: bids
create table public.bids (
    id uuid default uuid_generate_v4() primary key,
    auction_id uuid references public.auctions(id) not null,
    user_id uuid references auth.users(id) not null,
    amount numeric not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    constraint positive_bid check (amount > 0)
);

-- Table: payments
create table public.payments (
    id uuid default uuid_generate_v4() primary key,
    bid_id uuid references public.bids(id) not null,
    user_id uuid references auth.users(id) not null,
    amount numeric not null,
    status text not null default 'pending' check (status in ('pending', 'completed', 'failed')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Realtime functionality
alter publication supabase_realtime add table public.bids;
alter publication supabase_realtime add table public.auctions;

-- RLS Policies
alter table public.items enable row level security;
alter table public.auctions enable row level security;
alter table public.bids enable row level security;
alter table public.payments enable row level security;

create policy "Public items are viewable by everyone." on public.items for select using (true);
create policy "Public auctions are viewable by everyone." on public.auctions for select using (true);
create policy "Bids are viewable by everyone." on public.bids for select using (true);
