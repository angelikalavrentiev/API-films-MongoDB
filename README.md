# Movies API - Node.js / Express / MongoDB

Une API REST complète pour gérer des films, acteurs et critiques.

# Installation

npm install
npm i express mongoose dotenv nodemon

# Lancement

node seed.js
npm start

Le serveur démarre sur `http://localhost:5000`

## 📚 Routes disponibles

# Acteurs

GET /api/actors --> renvoie tous les acteurs

GET /api/actors/:id (avec la liste des films de l’acteur via lookup agrégé ou requête séparée)

POST /api/actors /

PUT /api/actors/:id /

DELETE /api/actors/:id

GET /api/actors/top — les 2 acteurs ayant joué dans le plus de films.

# Films

GET /api/movies
Renvoie tous les films 

GET /api/movies/:id
Retourne un film avec actors via .populate('actors').

POST /api/movies
Ajoute un film

PUT /api/movies/:id
Mise à jour complète/partielle.

DELETE /api/movies/:id
Supprime un film et les reviews associées

GET /api/movies/search?q=matrix
Recherche partielle insensible à la casse sur title (regex).

GET /api/movies/top-rated
Renvoie les films par note moyenne décroissante (agrégation)

GET /api/movies/:genre
Renvoie tous les films faisant partie d'un genre précisé dans l'url

GET /api/movies/:yearmin/:yearmax
Renvoie tous les films sortis entre yearmin et yearmax

# Critiques

GET /api/reviews?movie=<id> --> renvoie la liste des commentaires et notes pour un film donné

POST /api/reviews { movie, author, rating, comment } --> ajoute une review

DELETE /api/reviews/:id --> supprime une review

GET /api/reviews/:film --> renvoie la moyenne des notes pour un film

# Structure du projet

```
tp-movies-api/
├── src/
│   ├── app.js              # Point d'entrée
│   ├── config/
│   │   └── db.js           # Connexion MongoDB
│   ├── models/             # Schémas Mongoose
│   │   ├── Actor.js
│   │   ├── Movie.js
│   │   └── Review.js
│   ├── controllers/        # Logique métier
│   │   ├── actorController.js
│   │   ├── movieController.js
│   │   └── reviewController.js
│   └── routes/             # Définition des routes
│       ├── actorRoutes.js
│       ├── movieRoutes.js
│       └── reviewRoutes.js
├── seed.js                 # Données de test
├── .env                    # Variables d'environnement
└── package.json

# Notes

- Les notes des reviews vont de 1 à 10
- Les années de films sont limitées entre 1800 et 2100
- La date des reviews est automatiquement ajoutée
