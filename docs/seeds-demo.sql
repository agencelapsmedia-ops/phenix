-- Seeds Demo (produits, variantes, clients, transactions)
-- Assumes the schema in product-schema.sql is applied.
-- Adjust IDs if needed; uses explicit UUIDs for clarity.

-- Categories
insert into categories (id, name, slug, is_active, show_on_home)
values
  ('11111111-1111-1111-1111-111111111111', 'Éclairage DEL', 'eclairage-del', true, true)
on conflict (id) do nothing;

-- Media (placeholders)
insert into media (id, type, url, title) values
  ('22222222-2222-2222-2222-222222222222', 'image', 'https://picsum.photos/seed/led1/400/300', 'LED Panel'),
  ('22222222-2222-2222-2222-222222222223', 'image', 'https://picsum.photos/seed/led2/400/300', 'Wall Pack'),
  ('22222222-2222-2222-2222-222222222224', 'pdf', 'https://example.com/datasheet.pdf', 'Datasheet')
on conflict (id) do nothing;

-- Products
insert into products (id, type, sku, brand, name_short, category_id, is_active, is_visible_shop)
values
  ('33333333-3333-3333-3333-333333333333', 'variable', 'LED-PANEL-FAM', 'Generic', 'Panneau LED 40W/60W', '11111111-1111-1111-1111-111111111111', true, true),
  ('33333333-3333-3333-3333-333333333334', 'simple', 'WALLPACK-80W', 'Generic', 'Wall Pack 80W', '11111111-1111-1111-1111-111111111111', true, true)
on conflict (id) do nothing;

-- Product pricing (defaults)
insert into product_pricing (product_id, currency, cost_base, price_base)
values
  ('33333333-3333-3333-3333-333333333333', 'CAD', 60, 90),
  ('33333333-3333-3333-3333-333333333334', 'CAD', 50, 85)
on conflict (product_id) do nothing;

-- Product inventory (simple)
insert into product_inventory (product_id, stock_mode, stock_qty, lead_time_days)
values
  ('33333333-3333-3333-3333-333333333334', 'track', 120, 3)
on conflict (product_id) do nothing;

-- Variants for LED Panel
insert into product_variants (id, product_id, sku, name, attributes_json, is_active, is_visible_shop)
values
  ('44444444-4444-4444-4444-444444444441', '33333333-3333-3333-3333-333333333333', 'LED-PANEL-40W-4000K', '40W 4000K', '{"power_w":40,"cct_k":4000}', true, true),
  ('44444444-4444-4444-4444-444444444442', '33333333-3333-3333-3333-333333333333', 'LED-PANEL-60W-5000K', '60W 5000K', '{"power_w":60,"cct_k":5000}', true, true)
on conflict (id) do nothing;

-- Variant pricing
insert into variant_pricing (variant_id, currency, cost, price, is_taxable)
values
  ('44444444-4444-4444-4444-444444444441', 'CAD', 45, 70, true),
  ('44444444-4444-4444-4444-444444444442', 'CAD', 55, 85, true)
on conflict (variant_id) do nothing;

-- Variant inventory
insert into variant_inventory (variant_id, stock_mode, stock_qty, lead_time_days)
values
  ('44444444-4444-4444-4444-444444444441', 'track', 80, 2),
  ('44444444-4444-4444-4444-444444444442', 'track', 60, 2)
on conflict (variant_id) do nothing;

-- Product media links
insert into product_media (id, product_id, variant_id, kind, media_id, display_order)
values
  ('55555555-5555-5555-5555-555555555551', '33333333-3333-3333-3333-333333333333', null, 'image_main', '22222222-2222-2222-2222-222222222222', 1),
  ('55555555-5555-5555-5555-555555555552', '33333333-3333-3333-3333-333333333333', null, 'datasheet_pdf', '22222222-2222-2222-2222-222222222224', 1),
  ('55555555-5555-5555-5555-555555555553', '33333333-3333-3333-3333-333333333334', null, 'image_main', '22222222-2222-2222-2222-222222222223', 1)
on conflict (id) do nothing;

-- Specs (lighting)
insert into product_specs (id, product_id, variant_id, namespace, key, value_type, value_number, label, is_public)
values
  ('66666666-6666-6666-6666-666666666661', '33333333-3333-3333-3333-333333333333', null, 'lighting', 'voltage_range', 'string', null, 'Tension', true),
  ('66666666-6666-6666-6666-666666666662', '33333333-3333-3333-3333-333333333334', null, 'lighting', 'voltage_range', 'string', null, 'Tension', true)
on conflict (id) do nothing;

-- Pricing rules (exemple)
insert into pricing_rules (id, scope, scope_id, role, mode, value, priority, is_active)
values
  ('77777777-7777-7777-7777-777777777771', 'global', null, 'client', 'markup_percent', 0, 0, true),
  ('77777777-7777-7777-7777-777777777772', 'global', null, 'electrician', 'discount_percent', 10, 0, true),
  ('77777777-7777-7777-7777-777777777773', 'global', null, 'distributor', 'discount_percent', 15, 0, true)
on conflict (id) do nothing;

-- Clients demo
insert into clients (id, client_code, type, first_name, last_name, company_name, email, phone, city, province, postal_code)
values
  ('88888888-8888-8888-8888-888888888881', 'LAPL10', 'COMMERCIAL', 'Jonathan', 'Laplante', 'LAPSMEDIA', 'laplante@example.com', '450-555-1234', 'Montréal', 'QC', 'H1A1A1'),
  ('88888888-8888-8888-8888-888888888882', 'FREC10', 'COMMERCIAL', 'Xavier', 'Fréchette', 'FREC Inc.', 'frechette@example.com', '450-555-5678', 'Québec', 'QC', 'G1A1A1')
on conflict (id) do nothing;

-- Transactions demo (soumission brouillon + lignes)
insert into transactions (id, type, status, client_id, currency, subtotal, taxes, total, internal_inventory)
values
  ('99999999-9999-9999-9999-999999999991', 'quote', 'draft', '88888888-8888-8888-8888-888888888881', 'CAD', 140, 21, 161, false)
on conflict (id) do nothing;

insert into transaction_lines (id, transaction_id, product_id, variant_id, sku, name, quantity, unit_price, total_price)
values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1', '99999999-9999-9999-9999-999999999991', '33333333-3333-3333-3333-333333333333', '44444444-4444-4444-4444-444444444441', 'LED-PANEL-40W-4000K', '40W 4000K', 1, 70, 70),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa2', '99999999-9999-9999-9999-999999999991', '33333333-3333-3333-3333-333333333333', '44444444-4444-4444-4444-444444444442', '60W 5000K', 1, 85, 85)
on conflict (id) do nothing;

