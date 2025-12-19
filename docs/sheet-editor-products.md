# Sheet Editor — Produits (Parents)

Objectif : édition en masse des produits parents (simples et variables), sans toucher aux variantes (module séparé).  
Sources : tables `products`, `product_content`, `product_pricing`, `product_inventory`, `product_seo`, `product_media`, `product_specs`.

## Vues

### minimal_fast_edit
- `product.id` (ro)
- `product.is_active` (toggle)
- `shop.is_visible_shop` (toggle)
- `shop.is_featured` (toggle)
- `product.category_id` (select)
- `product.sku` (SKU parent, optionnel si type=variable)
- `product.name_short`
- `pricing.price_base`
- `pricing.cost_base`
- `inventory.stock_qty` (si type=simple)
- `inventory.lead_time_days` (si type=simple)
- `media.image_main_url`
- `media.tech_sheet_pdf_url`

### full
- Identité : `product.type`, `product.is_active`, `shop.is_visible_shop`, `shop.is_featured`, `product.category_id`, `product.display_order`, `product.brand`, `product.sku`, `product.name_short`, `product.name_full`
- Contenu : `content.shortDescription`, `content.longDescription`, `content.p1`, `content.h2_1`, `content.p2`, `content.h3`, `content.h2_2`
- Pricing : `pricing.currency`, `pricing.cost_base`, `pricing.price_base`, `pricing.is_taxable`
- Inventaire (simple) : `inventory.stock_mode`, `inventory.stock_qty`, `inventory.lead_time_days`, `inventory.min_qty`, `inventory.max_qty`
- Médias : `media.image_main_url`, `media.gallery_urls`, `media.tech_sheet_pdf_url`, `media.extra_docs_urls`
- SEO : `seo.slug`, `seo.h1_title`, `seo.meta_title`, `seo.meta_description`, `seo.canonical_url`
- Specs (lighting/DLC) : `specs.lighting.wattage`, `specs.lighting.cctKelvin`, `specs.lighting.voltageRange`, `specs.lighting.lumens`, `specs.lighting.efficacy`, `specs.lighting.cri`, `specs.lighting.beamAngle`, `specs.lighting.ipRating`, `specs.lighting.ikRating`, `specs.lighting.operatingTemp`, `specs.lighting.lifetimeHours`, `specs.lighting.dimmable`, `specs.lighting.driverIncluded`, `specs.dlc.isDlcCertified`, `specs.dlc.dlcListingId`, `specs.dlc.dlcCategory`, `specs.certifications.warrantyYears`, `specs.certifications.certificationsList`
- Admin : `admin.internalNotes`, `admin.updatedAt` (ro), `admin.updatedBy` (ro)

## Batch actions
- `bulk.setCategory` → `product.category_id`
- `bulk.setVisibility` → `shop.is_visible_shop`
- `bulk.setActive` → `product.is_active`
- `bulk.setFeatured` → `shop.is_featured`
- `bulk.setLeadTime` → `inventory.lead_time_days`
- `bulk.setPricing` → `pricing.price_base`, `pricing.cost_base`

## Règles
- `shop.is_visible_shop` n’enlève pas le produit du catalogue transactionnel.
- Si `product.type=variable`, le SKU parent est optionnel ; prix/stock réels sont au niveau variantes.
- Specs affichées conditionnellement selon catégorie (éclairage/DLC).
- Les médias listent des URLs/id ; liaison via `product_media`.

