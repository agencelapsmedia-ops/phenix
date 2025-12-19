# Sélection / Création Client dans la Boutique

Objectif : associer un client à la transaction sans bloquer le flux.

## Sélection client existant
- Champ recherche : format d’affichage “Nom Complet — CODECLIENT” (code en MAJ).
- Filtre sur nom, email, code.
- Rôle-aware : lister uniquement les clients visibles par le rôle (admin tout, distributeur/électricien leurs clients).

## Création rapide client
- Champs min : type client (RES/COM), nom/entreprise, email (optionnel), téléphone (optionnel).
- Génération code client selon règles (préfixe 4 lettres + 10/20/30…).
- Lier automatiquement électricien/distributeur si contexte (boutique via lien partenaire).
- Sauvegarder, puis associer à la transaction en cours.

## Règles
- Admin peut créer pour tout le monde.
- Distributeur : client lié à son org par défaut.
- Électricien : client lié à son org par défaut.
- Visibilité filtrée par rôle : un client n’est pas visible hors périmètre.

## États/Erreurs
- Email déjà utilisé : proposer de sélectionner le client existant.
- Code client collision : régénérer (pas de 2 codes identiques).
- Validation min : type client + nom/entreprise requis.

