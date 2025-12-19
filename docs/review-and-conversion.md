# Review / Conversion Transaction

Objectif : valider la transaction puis convertir (soumission → facture → achat).

## Review page
- Lignes (produits/variantes), quantités, prix (résolu), sous-total, taxes, total, marge (si autorisé).
- Client sélectionné (modifiable).
- Notes internes (optionnel).
- Actions :
  - Générer PDF
  - Envoyer au client
  - Convertir en facture
  - Convertir en achat

## Règles de conversion
- Soumission → Facture : verrouille prix/marge.
- Facture → Achat (fournisseur) : copie les lignes, ajuste type, garde lien contrat.
- Traçabilité : conserver transactionId, version PDF.

## États
- Loading : skeleton.
- Erreurs : client manquant, lignes vides, variante manquante.
- Lock : après conversion, certaines valeurs deviennent read-only.

