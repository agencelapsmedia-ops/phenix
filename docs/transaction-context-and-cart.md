# Transaction Active & Panier Transactionnel

Objectif : maintenir une transaction (soumission/facture/achat) pendant la navigation boutique, ajouter des produits, réviser totaux.

## Contexte transaction
- Garder `transactionId` dans un store (context).
- Si aucune transaction : créer un brouillon (type soumission).
- Type de transaction : soumission, facture, achat (et commande inventaire interne).

## Panier transactionnel
- Affiche les lignes : produit simple → product_id/sku ; variable → variant_id/variant_sku (+ product_id).
- Colonnes : nom, SKU, prix (résolu par rôle), quantité modifiable, suppression.
- Totaux : sous-total, taxes, total, marge (si droit).
- Actions : sélectionner/créer client, passer à la révision.

## Règles
- Ajouter depuis catalogue/fiche : alimenter la transaction active.
- Visibilité boutique n’enlève pas du catalogue transactionnel.
- Variable : exiger la variante choisie (sinon erreur).
- Inventaire interne : pas de client, assigner org connectée comme “client” interne.

## États
- Loading : skeleton sur lignes.
- Empty : “Aucun article”.
- Erreur : variante manquante, client requis (si policy).

## Conversion
- Depuis la transaction : conversion soumission → facture → achat (hors périmètre panier, mais conserver l’ID pour suite).

