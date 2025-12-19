# Fiche Produit (Consultation + Ajout à la transaction)

Objectif : permettre de comprendre et d’ajouter un produit (simple ou variable) dans la transaction active.

## Sections
- Galerie images.
- Description courte + longue.
- Spécifications (lighting/DLC...) via `product_specs`.
- Documents (PDF fiche technique, docs complémentaires).
- Sélecteur de variante (si type=variable) :
  - Attributs (ex: wattage, CCT, voltage, couleur).
  - Affiche SKU variante, prix, stock, délai.
- Actions :
  - Ajouter à la transaction (obligatoire après sélection variante).
  - Quantité +/-

## Règles prix/stock
- Simple : prix/stock = product_pricing/product_inventory.
- Variable : prix/stock = variant_pricing/variant_inventory.
- Parent SKU optionnel ; transaction = toujours sur variant_id + variant_sku.

## États
- Loading (skeleton).
- Erreur “Sélectionnez une variante” si type=variable sans choix.
- Document absent : masquer le lien PDF.

## Rôles
- Prix selon `pricing_rules`, marge visible si autorisé.
- Admin/distributeur : accès rapide à “Modifier produit”.

## Interaction transactionnelle
- Si pas de transaction active : créer brouillon.
- Conserver `transactionId` dans le contexte.
- Ajouter = ligne avec variant_id/sku (ou product_id si simple).

