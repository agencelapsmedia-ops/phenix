# Permissions & Rôles — Boutique/Produits

Objectif : définir qui voit quoi et quelles actions sont autorisées (listing, prix/marge, édition).

## Visibilité catalogue
- Tous les rôles voient le catalogue (produits actifs). `is_visible_shop` filtre l’affichage boutique mais ne retire pas du catalogue transactionnel.
- Rôles :
  - Admin : tout
  - Distributeur : tout (dans le catalogue), marges visibles si autorisées
  - Électricien : tout (catalogue), marges selon autorisations
  - Client : catalogue public, jamais les marges

## Prix / Marge
- Prix résolus par `pricing_rules` (variant > product > category > brand > global).
- Marges visibles : Admin ; Distributeur/Électricien selon droit ; Client jamais.

## Actions cartes/fiche
- Ajouter à la transaction : tous les rôles (selon flux autorisé).
- Modifier produit : Admin ; Distributeur si droit explicite ; Électricien non ; Client non.
- Télécharger PDF : tous si public ; internes réservés (is_public=false).

## Sheet Editor
- Produits : Admin ; Distributeur si autorisé (pas les champs verrouillés) ; Électricien non ; Client non.
- Variantes : idem.

## Clients (dans la boutique)
- Admin : sélectionne/crée pour tout périmètre.
- Distributeur/Électricien : seulement leurs clients (visibilité filtrée).
- Client : uniquement lui-même (si portail).

## Transactions
- Tous peuvent créer/ajouter s’ils ont droit au type de transaction (soumission/facture/achat). Client généralement limité.
- Commande inventaire interne : Distributeur/Électricien ; Admin oui ; Client non.

