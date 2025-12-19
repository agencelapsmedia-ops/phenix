# Sheet Editor — Variantes

Objectif : édition en masse des variantes (SKU unique, prix/stock propres), séparé des produits parents.  
Sources : tables `product_variants`, `variant_pricing`, `variant_inventory`, `product_specs`, `product_media`.

## Vues

### variants_fast_edit (recommandée)
- `variant.id` (ro)
- `variant.product_id` (ro)
- `variant.sku` (obligatoire, unique)
- `variant.name`
- `variant.is_active` (toggle)
- `variant.is_visible_shop` (toggle)
- `variant.attributes_json` (ou colonnes d’attributs dédiées)
- `pricing.price`
- `pricing.cost`
- `inventory.stock_qty`
- `inventory.lead_time_days`
- `media.image_variant_url`
- `media.pdf_variant_url`

### variants_full (si besoin)
- Identité : `variant.id`, `variant.product_id`, `variant.sku`, `variant.name`, `variant.is_active`, `variant.is_visible_shop`, `variant.attributes_json`
- Pricing : `pricing.currency`, `pricing.cost`, `pricing.price`, `pricing.is_taxable`
- Inventaire : `inventory.stock_mode`, `inventory.stock_qty`, `inventory.lead_time_days`
- Médias : `media.image_variant_url`, `media.techSheetPdfUrl` (variante), `media.extraDocs`
- Specs : mêmes clés que produit mais au niveau variante (lighting/DLC, etc.)

## Règles
- SKU variante obligatoire, unique globale ; validation au blur.
- Prix/stock transactionnels = niveau variante pour les produits variables.
- Parent SKU optionnel ; ne jamais utiliser le parent en transaction si type=variable.
- Les specs peuvent être spécifiques à la variante (ex: voltage/wattage).
- Visibilité boutique toggle ; n’exclut pas du catalogue transactionnel si non visible (règle app).

## Batch actions
- `bulk.setActive` → `variant.is_active`
- `bulk.setVisible` → `variant.is_visible_shop`
- `bulk.setPricing` → `pricing.price`, `pricing.cost`
- `bulk.setLeadTime` → `inventory.lead_time_days`
- (optionnel) `bulk.setAttributes` si formaté (JSON merge)

## Validation
- Unicité SKU : blocage si déjà existant.
- Champs numériques : prix/cost ≥ 0, stock ≥ 0.
- `attributes_json` valid JSON ; sinon erreur explicite.

