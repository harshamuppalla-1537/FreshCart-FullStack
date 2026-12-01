-- Run this entire file in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  category text not null check (category in ('Fruits','Vegetables','Dairy','Bakery','Snacks')),
  price numeric(10,2) not null check (price >= 0),
  unit text not null default '1 item',
  emoji text default '🛒',
  stock integer not null default 0 check (stock >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  delivery_address text not null,
  total_amount numeric(10,2) not null check (total_amount >= 0),
  status text not null default 'placed' check (status in ('placed','processing','out_for_delivery','delivered','cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(10,2) not null,
  line_total numeric(10,2) not null
);

create index if not exists products_category_idx on public.products(category);
create index if not exists orders_created_at_idx on public.orders(created_at desc);
create index if not exists order_items_order_id_idx on public.order_items(order_id);

-- Demo catalog. Safe to run more than once.
insert into public.products(name,description,category,price,unit,emoji,stock) values
('Red Apples','Crisp and sweet apples','Fruits',180,'1 kg','🍎',40),
('Bananas','Fresh ripe bananas','Fruits',60,'1 dozen','🍌',60),
('Oranges','Juicy oranges','Fruits',95,'1 kg','🍊',35),
('Mangoes','Seasonal sweet mangoes','Fruits',140,'1 kg','🥭',25),
('Green Grapes','Seedless green grapes','Fruits',110,'500 g','🍇',30),
('Watermelon','Refreshing whole watermelon','Fruits',75,'1 piece','🍉',20),
('Tomatoes','Farm fresh tomatoes','Vegetables',35,'1 kg','🍅',50),
('Potatoes','Everyday potatoes','Vegetables',40,'1 kg','🥔',60),
('Carrots','Crunchy carrots','Vegetables',55,'1 kg','🥕',30),
('Broccoli','Fresh green broccoli','Vegetables',85,'1 piece','🥦',20),
('Spinach','Fresh leafy spinach','Vegetables',30,'1 bunch','🥬',35),
('Onions','Red onions','Vegetables',45,'1 kg','🧅',55),
('Milk','Full cream milk','Dairy',32,'500 ml','🥛',80),
('Paneer','Fresh soft paneer','Dairy',95,'200 g','🧀',25),
('Yogurt','Plain creamy yogurt','Dairy',45,'400 g','🥣',35),
('Butter','Salted butter','Dairy',58,'100 g','🧈',30),
('Cheddar Cheese','Cheddar cheese slices','Dairy',125,'200 g','🧀',20),
('Brown Bread','Whole wheat bread','Bakery',48,'1 loaf','🍞',40),
('Croissant','Buttery baked croissant','Bakery',65,'2 pieces','🥐',25),
('Chocolate Muffin','Soft chocolate muffin','Bakery',55,'1 piece','🧁',20),
('Oat Cookies','Crunchy oat cookies','Snacks',75,'1 pack','🍪',30),
('Potato Chips','Classic salted chips','Snacks',30,'1 pack','🥔',50),
('Mixed Nuts','Roasted mixed nuts','Snacks',160,'200 g','🥜',15),
('Dark Chocolate','Rich dark chocolate','Snacks',90,'1 bar','🍫',25)
on conflict do nothing;

-- Demo-friendly read access for the anon/public role.
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
drop policy if exists "Anyone can read active products" on public.products;
create policy "Anyone can read active products" on public.products for select to anon, authenticated using (is_active = true);
-- Orders are written by the backend service-role key; do not expose order data publicly.
