# tp-222
devoir
  Blog - 

- Nom : SOUGA
- Prénom : THEODORA
MATRICULE :24G2789

Objectif
Ce projet consiste à développer une API backend permettant de gérer des articles (création, lecture, modification, suppression).

Technologies utilisées

- Node.js
- Express
- Données stockées en mémoire (tableau)

Installation

1. Installer Node.js
2.  OUVRIR le projet
3. Installer les dépendances :
npm install

4. Lancer le serveur :
node app.js

Lancer l'application

Le serveur démarre sur :

http://localhost:3000 ou http://localhost:3000/api/articles

 Endpoints disponibles
 Créer un article
POST "/api/articles"

 *Lire tous les articles

- GET "/api/articles"
-  Lire un article

- GET "/api/articles/:id"
Modifier un article

- PUT "/api/articles/:id"

 Supprimer un article
DELETE "/api/articles/:id"

 Rechercher un article

- GET "/api/articles/search?query=texte"

 *Test de l’API

Les tests peuvent être effectués avec :

- Postman
- Navigateur 


 Structure du projet

/blog
app.js
sever.js

Conclusion

Ce projet m’a permis de comprendre :
-Le fonctionnement d’une API 
- La gestion des routes avec Express
