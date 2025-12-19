# Catalogue & Cartes Produit (Boutique)

Objectif : afficher le catalogue transactionnel, cartes produit, et actions immédiates (voir/ajouter). Rôles : admin, distributeur, électricien, client (prix/marges adaptés).

## Catalogue (Liste)
- Recherche texte : nom, SKU, description.
- Filtres : catégorie, stock, vedettes, tri (plus récent / nom).
- Vue grille par défaut (option liste).
- Pagination ou infinite scroll.
- Les produits affichés sont ceux du catalogue unique (is_active=true). `is_visible_shop` contrôle l’affichage, mais n’enlève pas du catalogue transactionnel.

### Données carte (listing)
- Image principale.
- Nom du produit.
- SKU (parent ou variante si sélectionnée).
- Prix selon rôle (résolution pricing_rules).
- Stock/délai (variant si sélectionné, sinon produit si simple).
- Badges : Actif / Visible / En stock.
- Boutons : Voir le produit, Ajouter à la transaction.
- Menu ⋮ (admin/distributeur) : Modifier produit, Voir fiche technique.

## Fiche produit (consultation)
- Galerie images.
- Description courte/longue.
- Specs (lighting/DLC...) via product_specs.
- Téléchargement fiche PDF.
- Sélecteur de variante si type=variable :
  - Attributs (ex: wattage, CCT, voltage).
  - Affiche SKU variante, prix variante, stock/délai variante.
- Actions : Ajouter à la transaction, Ajuster quantité.

## Règles Produit/Variante
- Simple : prix/stock = product_pricing/product_inventory.
- Variable : prix/stock = variant_pricing/variant_inventory ; parent SKU optionnel, jamais utilisé en transaction.
- SKU variante obligatoire et unique.

## Rôles & Prix/Marges
- Prix affiché résolu par `pricing_rules` (scope variant > product > category > brand > global).
- Marges visibles seulement si permission (admin/distributeur selon règles).

## États & Erreurs
- Loading : skeleton cartes.
- Empty : “Aucun produit”.
- Erreurs : “Sélectionnez une variante” si variable sans choix.
- Duplicate SKU : bloquer à la saisie (édition, pas listing).

## Transaction awareness
- Ajouter = crée/alimente la transaction active (soumission/facture/achat).
- Garder `transactionId` dans le contexte ; si aucune, créer brouillon.
- Client peut être choisi après (panier transactionnel).

