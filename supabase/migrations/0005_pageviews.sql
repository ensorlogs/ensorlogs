-- Ensor.Logs — lightweight pageview stats for the admin panel.
-- Privacy-friendly: no IPs, no cookies — anonymous visitor id generated
-- client-side, country from Vercel's geo header, device from viewport.

create table if not exists public.pageviews (
  id          uuid primary key default gen_random_uuid(),
  path        text not null,
  referrer    text,
  country     text,
  device      text,
  visitor     text,
  created_at  timestamptz not null default now()
);

create index if not exists pageviews_created_idx
  on public.pageviews (created_at desc);
create index if not exists pageviews_path_idx
  on public.pageviews (path);

-- No policies: only the service role (API route + admin page) can
-- read or write this table.
alter table public.pageviews enable row level security;
