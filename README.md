# PHÉNIX Mobile – Expo / React Native

Application mobile bilingue (FR/EN) pour la gestion commerciale et opérationnelle avec rôles : Admin (RCA Distribution), Électricien, Distributeur, Client. UI et PDF sont white-label selon le rôle (les électriciens ne doivent jamais voir « RCA Distribution »).

## Stack
- Expo (React Native, TypeScript, Expo Router)
- React Navigation (tabs)
- TanStack Query (à ajouter)
- Expo SecureStore (tokens), Notifications, Image Picker (à ajouter)
- Backend REST/GraphQL (non inclus ici) avec génération PDF côté serveur recommandée

## Prérequis
- Node.js LTS installé
- npm (fourni avec Node)
- Optionnel pour tester : Expo Go sur mobile ou émulateur Android / simulateur iOS

## Installation rapide
1) Ouvrir un terminal dans ce dossier `PHENIX`.  
2) Installer les dépendances : `npm install`  
   - Télécharge les librairies nécessaires au projet.  
3) Démarrer : `npx expo start`  
   - Expo affiche un QR code (Expo Go) et propose Android/iOS/Web.  
   - Raccourcis utiles : `a` (Android), `i` (iOS), `w` (Web).

Scripts disponibles :
- `npm run start` : lance Expo.
- `npm run android` / `npm run ios` / `npm run web` : lance directement la plateforme cible.
- `npm run lint` : vérifie le lint.
- `npm run reset-project` : remet le squelette Expo (utile si vous voulez repartir de zéro).

## Structure actuelle
- `app/` : routes Expo Router (tabs de démo).
- `components/` : composants UI de base (parallax, themed view/text, etc.).
- `constants/theme.ts` : thème de base.
- `assets/` : icônes et splash par défaut.
- `scripts/reset-project.js` : script fourni par Expo.
- À ajouter pour le produit : `modules/` (auth, clients, contracts, documents, warranty, crm), `services/` (API), `i18n/` (FR/EN), `types/`, `stores/` ou `queries/`.

## Règles de rôles et marques
- Admin = RCA Distribution (identité visible uniquement pour l’admin).
- Électricien / Distributeur = Électrique Pro (branding, PDF et UI). Jamais afficher « RCA Distribution » à ces rôles.
- Client = voit ses propres documents/garanties/statuts.
- CRM : visible uniquement pour l’Admin (aucun menu ni endpoint pour les autres).

## Modules (ordre MVP recommandé)
1) Auth + rôles + choix langue (FR/EN).
2) Clients + génération code résidentiel (ex: LAPL10, LAPL20...).
3) Contrats/dossiers (client peut avoir plusieurs contrats).
4) Soumissions (PDF + email).
5) Factures / Achats (PDF + email).
6) Demandes de garantie (règles de visibilité selon rôle).
7) CRM Admin-only.
8) Notifications (push) sur événements clés.

## Langues
- FR/EN avec choix au login et modifiable dans paramètres.
- Prévoir i18n (par ex. `i18next` ou `@lingui`) avec dictionnaires pour UI et étiquettes PDF.
- Les PDF doivent être générés dans la langue de l’utilisateur.

## White-label & PDF
- Admin → PDF au nom de RCA Distribution.
- Électricien/Distributeur → PDF au nom de Électrique Pro + logo/info de l’entreprise associée.
- Stocker les PDF via le backend (URLs signées). L’app récupère et affiche/partage.

## Sécurité & données
- Tokens dans SecureStore (Expo) côté app.
- RBAC strict côté backend (ne jamais faire confiance au front).
- Audit minimal : création/modif/suppression de documents, envois email, changements de statuts.
- URLs de fichiers sécurisées (signées).

## Configuration à prévoir
- Backend : URL API (ex: `EXPO_PUBLIC_API_URL=https://api.example.com`).
- Auth : endpoints login/reset, rafraîchissement de token si disponible.
- Notifications : clés Expo / FCM / APNs (gérées côté serveur).
- Stockage fichiers : endpoints d’upload (garantie) et récupération PDF.

## Prochaines étapes suggérées
- Mettre en place `EXPO_PUBLIC_API_URL` (via `.env` et `app.config`) pour pointer vers le backend.
- Ajouter TanStack Query + client API centralisé (`services/api.ts`).
- Créer le module Auth : écrans login/reset, stockage du token, guard par rôle.
- Ajouter i18n FR/EN et un sélecteur de langue dès le login.
- Définir la navigation : tabs pour rôle, masquer totalement le CRM pour non-admin.
- Mettre à jour le thème avec la charte : verts (#006637, #009447, #37AE4A), gris (#58595B), boutons radius 14–16px, polices Volte (titres) et Cerebri Sans Pro (texte).

## Ressources utiles
- Expo Router : https://docs.expo.dev/router/introduction
- SecureStore : https://docs.expo.dev/versions/latest/sdk/securestore/
- Notifications : https://docs.expo.dev/push-notifications/overview/
- Image Picker : https://docs.expo.dev/versions/latest/sdk/imagepicker/
