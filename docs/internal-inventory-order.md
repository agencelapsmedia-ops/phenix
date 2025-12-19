# Commande Inventaire Interne

Objectif : permettre aux distributeurs/électriciens d’acheter pour leur propre inventaire, sans client final.

## Règles
- Toggle “commande inventaire interne”.
- Pas de client requis ; assigner automatiquement l’organisation connectée comme “client” interne.
- Lignes produits/variantes identiques au flux normal.
- Impact inventaire : décrémenter le stock côté fournisseur si applicable (selon logique back).
- Tarification : mêmes règles de prix/marge par rôle (mais marge peut être masquée).

## UI
- Checkbox/Toggle dans le panier ou la review.
- Indication claire “Inventaire interne”.
- Dans l’historique/transactions : type = achat interne (ou tag).

## Conversion
- Peut rester en état achat (pas besoin de facture client).
- Pas de PDF client ; un bon interne peut être généré si besoin.

