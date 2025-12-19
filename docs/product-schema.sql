-- Phoenix Product Data Model (clean, normalized)
-- Products, Variants, Pricing, Inventory, Media, Specs, Categories, Pricing Rules
-- Compatible with: Boutique = Transactions, Sheet Editor, Variants, SEO, Docs

-- Note: adjust uuid vs serial as per your DB; here we assume Postgres with uuid + gen_random_uuid()

create extension if not exists "pgcrypto";

-- 1) Categories
create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  parent_id uuid references categories(id) on delete set null,
  image_id uuid,
  icon_name text,
  display_order int not null default 0,
  is_active boolean not null default true,
  show_on_home boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_categories_parent on categories(parent_id);
create index if not exists idx_categories_active on categories(is_active);

-- 2) Media (minimal)
create table if not exists media (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('image','pdf','file')),
  url text not null,
  title text,
  alt text,
  caption text,
  mime_type text,
  size_bytes int,
  width int,
  height int,
  created_at timestamptz not null default now()
);

-- 3) Products (parent)
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('simple','variable')),
  sku text unique, -- required if simple; optional if variable parent
  brand text,
  name_short text not null,
  name_full text,
  category_id uuid references categories(id) on delete set null,
  is_active boolean not null default true,
  is_visible_shop boolean not null default true,
  is_featured boolean not null default false,
  display_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid,
  updated_by uuid
);
create index if not exists idx_products_category_id on products(category_id);
create index if not exists idx_products_visible_active on products(is_visible_shop, is_active);
create index if not exists idx_products_featured on products(is_featured);

-- 4) Product content (text blocks)
create table if not exists product_content (
  product_id uuid primary key references products(id) on delete cascade,
  description_short text,
  description_long text,
  p1 text,
  h2_1 text,
  p2 text,
  h3 text,
  h2_2 text
);

-- 5) Product SEO
create table if not exists product_seo (
  product_id uuid primary key references products(id) on delete cascade,
  slug text not null unique,
  h1_title text,
  meta_title text,
  meta_description text,
  canonical_url text
);

-- 6) Product pricing (base)
create table if not exists product_pricing (
  product_id uuid primary key references products(id) on delete cascade,
  currency text not null default 'CAD',
  cost_base numeric(12,2) not null default 0,
  price_base numeric(12,2) not null default 0,
  is_taxable boolean not null default true
);

-- 7) Product inventory (for simple products)
create table if not exists product_inventory (
  product_id uuid primary key references products(id) on delete cascade,
  stock_mode text not null check (stock_mode in ('track','dont_track','backorder')) default 'track',
  stock_qty int not null default 0,
  lead_time_days int not null default 0,
  min_qty int,
  max_qty int
);

-- 8) Product media references (also used by variants)
create table if not exists product_media (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  variant_id uuid references product_variants(id) on delete cascade,
  kind text not null check (kind in ('image_main','image_gallery','datasheet_pdf','doc_extra')),
  media_id uuid not null references media(id) on delete cascade,
  display_order int not null default 0,
  is_public boolean not null default true
);
-- Indexes will be created after product_variants exists (see end).

-- 9) Product specs (extensible, product or variant level)
create table if not exists product_specs (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  variant_id uuid references product_variants(id) on delete cascade,
  namespace text not null,
  key text not null,
  value_type text not null check (value_type in ('string','number','bool','json')),
  value_string text,
  value_number numeric,
  value_bool boolean,
  value_json jsonb,
  unit text,
  label text,
  display_order int not null default 0,
  is_public boolean not null default true,
  is_filterable boolean not null default false,
  unique (product_id, coalesce(variant_id, '00000000-0000-0000-0000-000000000000'), namespace, key)
);
create index if not exists idx_specs_namespace_key on product_specs(namespace, key);
create index if not exists idx_specs_filterable on product_specs(is_filterable);

-- 10) Variants (each variation = unique SKU)
create table if not exists product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  sku text not null unique,
  name text,
  attributes_json jsonb not null default '{}',
  is_active boolean not null default true,
  is_visible_shop boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_variants_product_id on product_variants(product_id);

-- 11) Variant pricing
create table if not exists variant_pricing (
  variant_id uuid primary key references product_variants(id) on delete cascade,
  currency text not null default 'CAD',
  cost numeric(12,2) not null default 0,
  price numeric(12,2) not null default 0,
  is_taxable boolean not null default true
);

-- 12) Variant inventory
create table if not exists variant_inventory (
  variant_id uuid primary key references product_variants(id) on delete cascade,
  stock_mode text not null check (stock_mode in ('track','dont_track','backorder')) default 'track',
  stock_qty int not null default 0,
  lead_time_days int not null default 0
);

-- 13) Pricing rules (role-based)
create table if not exists pricing_rules (
  id uuid primary key default gen_random_uuid(),
  scope text not null check (scope in ('global','brand','category','product','variant')),
  scope_id uuid,
  role text not null check (role in ('admin','distributor','electrician','client')),
  mode text not null check (mode in ('markup_percent','markup_fixed','discount_percent','fixed_price')),
  value numeric(12,4) not null,
  priority int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_pricing_rules_scope_role_priority on pricing_rules(scope, role, priority);

-- 14) Backfill indexes that depend on product_variants
create index if not exists idx_product_media_product_kind on product_media(product_id, kind);
create index if not exists idx_product_media_variant_kind on product_media(variant_id, kind);

-- Notes:
-- - For variable products, product_pricing/inventory can serve as defaults, but the truth for transactions is variant_pricing/inventory.
-- - For simple products, use product_pricing/inventory and no variants.
-- - SKU parent optional if type=variable; SKU variant required and unique.
-- - Visibility shop does not remove product from transaction catalog (rule to enforce in app logic).
-- - Extend namespaces/keys in product_specs for DLC/lighting or other verticals.

------------------------------------------------------------
-- Clients / Transactions / Contracts / Documents (add-on) --
------------------------------------------------------------

-- Clients
create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid,
  distributor_org_id uuid,
  electrician_org_id uuid,
  client_code text not null,
  type text not null check (type in ('RESIDENTIAL','COMMERCIAL')),
  first_name text,
  last_name text,
  company_name text,
  email text,
  phone text,
  address_line1 text,
  address_line2 text,
  city text,
  province text,
  postal_code text,
  country text default 'CANADA',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (client_code),
  constraint chk_clients_neq_digits check (true) -- placeholder if you add NEQ
);
create index if not exists idx_clients_org on clients(organization_id);
create index if not exists idx_clients_distributor on clients(distributor_org_id);
create index if not exists idx_clients_electrician on clients(electrician_org_id);

-- Transactions
create table if not exists transactions (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('quote','invoice','purchase')),
  status text not null default 'draft',
  client_id uuid references clients(id) on delete set null,
  organization_id uuid,
  distributor_org_id uuid,
  electrician_org_id uuid,
  contract_id uuid,
  currency text not null default 'CAD',
  subtotal numeric(12,2) not null default 0,
  taxes numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  internal_inventory boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_transactions_client on transactions(client_id);
create index if not exists idx_transactions_org on transactions(organization_id);

-- Transaction lines
create table if not exists transaction_lines (
  id uuid primary key default gen_random_uuid(),
  transaction_id uuid not null references transactions(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  variant_id uuid references product_variants(id) on delete set null,
  sku text,
  name text,
  quantity int not null default 1,
  unit_price numeric(12,2) not null default 0,
  total_price numeric(12,2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_lines_transaction on transaction_lines(transaction_id);

-- Contracts
create table if not exists contracts (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references clients(id) on delete set null,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Documents (liés aux transactions/contrats)
create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  contract_id uuid references contracts(id) on delete cascade,
  transaction_id uuid references transactions(id) on delete cascade,
  type text not null check (type in ('quote_pdf','invoice_pdf','purchase_pdf','tech_doc','other')),
  url text not null,
  version int not null default 1,
  created_at timestamptz not null default now()
);

-- Status history (transactions)
create table if not exists transaction_status_history (
  id uuid primary key default gen_random_uuid(),
  transaction_id uuid not null references transactions(id) on delete cascade,
  from_status text,
  to_status text not null,
  note text,
  changed_by uuid,
  created_at timestamptz not null default now()
);
create index if not exists idx_status_hist_tx on transaction_status_history(transaction_id, created_at desc);

