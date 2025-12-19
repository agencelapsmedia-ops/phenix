# Tests & Validation (Boutique/Produits)

Objectif : valider le flux complet et les règles clés.

## Scénarios à tester
1) Produit simple
- Affichage carte + fiche, ajout au panier, stock/délai, prix résolu, marge (si autorisé).
2) Produit variable
- Sélecteur variante obligatoire, prix/stock variante, ajout au panier avec variant_id/sku.
3) Prix par rôle
- Admin vs Distributeur vs Électricien vs Client : prix affiché selon pricing_rules, marge masquée pour client.
4) Marges visibles
- Admin voit la marge ; Distributeur/Électricien si droit ; Client non.
5) Visibilité boutique
- is_visible_shop=false : produit caché en boutique mais toujours sélectionnable en transaction si on force (règle app).
6) Client sélection/création
- Recherche client (format Nom — CODE), création rapide, code client auto sans collision.
7) Transaction
- Ajouter produit/variante, modifier quantités, voir totaux, passer à la review.
8) Review / Conversion
- Générer PDF, envoyer, convertir soumission→facture→achat, verrouillage des prix après conversion.
9) Inventaire interne
- Toggle inventaire, pas de client, assignation org connectée, commande enregistrée.
10) Sheet Editor
- Parent : SKU optionnel pour variable ; éditions prix/stock pour simples ; specs, SEO.
- Variantes : SKU unique, prix/stock, visibilité, validation duplicats.

## États & erreurs
- Variante manquante (erreur bloquante).
- Client requis (si policy).
- Duplicate SKU (blocage).
- Fichiers manquants (doc) : lien caché.

## i18n
- FR/EN : aucun texte en dur ; vérifier clés shop/sheetEditor.

## Rappels règles
- Un seul catalogue, pas de duplication.
- Variable = prix/stock au niveau variante ; parent SKU optionnel, jamais en transaction.
- Visibilité boutique n’enlève pas du catalogue transactionnel (contrôlé par l’app).

