-- Run once in a new, dedicated QuickServe Lite Supabase project.
begin;
create table public.profiles(id uuid primary key references auth.users(id) on delete cascade,role text not null default 'customer' check(role in ('customer','admin')));
create table public.orders(id uuid primary key default gen_random_uuid(),customer_id uuid not null references auth.users(id) on delete restrict,product_id text not null check(product_id in ('burger','pizza','pasta')),status text not null default 'pending' check(status in ('pending','preparing','completed','cancelled')),created_at timestamptz not null default now());
create table public.reviews(id uuid primary key default gen_random_uuid(),author_id uuid not null references auth.users(id) on delete cascade,body text not null check(char_length(btrim(body)) between 1 and 300),created_at timestamptz not null default now());
create function public.new_profile() returns trigger language plpgsql security definer set search_path='' as $$begin insert into public.profiles(id) values(new.id);return new;end;$$;
revoke all on function public.new_profile() from public,anon,authenticated;
create trigger quickserve_profile after insert on auth.users for each row execute function public.new_profile();
insert into public.profiles(id) select id from auth.users on conflict do nothing;
alter table public.profiles enable row level security;
alter table public.orders enable row level security;
alter table public.reviews enable row level security;
-- Explicit column grants deny clients the ability to change roles, prices, timestamps or owner IDs.
revoke all on public.profiles,public.orders,public.reviews from public,anon,authenticated;
grant select on public.profiles to authenticated;
grant select on public.orders to authenticated;
grant insert(customer_id,product_id) on public.orders to authenticated;
grant update(status) on public.orders to authenticated;
grant select(id,body,created_at) on public.reviews to anon,authenticated;
grant insert(author_id,body) on public.reviews to authenticated;
create policy own_profile on public.profiles for select to authenticated using (id=(select auth.uid()));
-- The role lookup is itself constrained to the caller's own profile.
create policy own_or_admin_orders on public.orders for select to authenticated using (customer_id=(select auth.uid()) or exists(select 1 from public.profiles p where p.id=(select auth.uid()) and p.role='admin'));
create policy own_order_insert on public.orders for insert to authenticated with check(customer_id=(select auth.uid()) and status='pending');
create policy admin_order_update on public.orders for update to authenticated using (exists(select 1 from public.profiles p where p.id=(select auth.uid()) and p.role='admin')) with check (exists(select 1 from public.profiles p where p.id=(select auth.uid()) and p.role='admin'));
create policy readable_reviews on public.reviews for select to anon,authenticated using (true);
create policy own_review_insert on public.reviews for insert to authenticated with check(author_id=(select auth.uid()));
commit;
