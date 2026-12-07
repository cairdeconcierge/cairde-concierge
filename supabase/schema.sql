-- Run this in your Supabase SQL editor to create the blog_posts table

create table if not exists public.blog_posts (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  title       text not null,
  excerpt     text,
  image_url   text,
  alt_text    text,
  author      text not null default 'Cairde Concierge',
  published_at timestamptz not null default now(),
  read_time   text,
  meta_description text,
  keywords    text[],
  -- content is an array of sections: [{ heading?: string, paragraphs: string[] }]
  content     jsonb not null default '[]'::jsonb,
  created_at  timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.blog_posts enable row level security;

-- Allow public read access (blog is public)
create policy "Public can read blog posts"
  on public.blog_posts
  for select
  using (true);

-- Only authenticated users (admins) can insert/update/delete
create policy "Authenticated users can manage blog posts"
  on public.blog_posts
  for all
  using (auth.role() = 'authenticated');

-- Index for fast slug lookups
create index if not exists blog_posts_slug_idx on public.blog_posts (slug);

-- Index for ordering by date
create index if not exists blog_posts_published_at_idx on public.blog_posts (published_at desc);

-- ─────────────────────────────────────────────────────────────
-- Reviews (testimonials shown on the landing page)
-- ─────────────────────────────────────────────────────────────

create table if not exists public.reviews (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  -- e.g. "Daughter of a client, Rathmines"
  relation    text,
  rating      smallint not null default 5 check (rating between 1 and 5),
  quote       text not null,
  published   boolean not null default false,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now()
);

alter table public.reviews enable row level security;

-- Visitors can only see reviews that have been approved for the site
create policy "Public can read published reviews"
  on public.reviews
  for select
  using (published = true);

-- Only admins (app_metadata.role = 'admin') can see drafts and manage reviews
create policy "Admins can manage reviews"
  on public.reviews
  for all
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create index if not exists reviews_published_order_idx
  on public.reviews (published, sort_order, created_at desc);
