# Projet de Réservation de Tickets

Ce projet Angular permet de gérer la réservation de tickets pour différents événements.

## Structure du Projet

```
src/
├── app/
│   ├── core/
│   │   ├── models/          # Modèles de données
│   │   └── services/        # Services (Auth, Events, Reservations)
│   ├── features/
│   │   ├── auth/            # Authentification (Login/Register)
│   │   ├── events/          # Gestion des événements
│   │   ├── reservations/    # Gestion des réservations
│   │   ├── home/            # Page d'accueil
│   │   └── contact/         # Page de contact
│   └── shared/              # Composants partagés
```

## Installation et Démarrage

### 1. Installer les dépendances

```bash
npm install
```

### 2. Démarrer le backend simulé (json-server)

```bash
npm run backend
```

Le serveur sera accessible sur http://localhost:3000

### 3. Démarrer l'application Angular

```bash
npm start
```

L'application sera accessible sur http://localhost:4200

### 4. Démarrer les deux en même temps

```bash
npm run dev
```

## Base de Données Simulée

Le fichier `db.json` contient des données d'exemple :

- **Événements** : Concerts, théâtre, sport, art, conférences
- **Utilisateurs** : Comptes de test (email: bechir.bf2@gmail.com, password: password123)
- **Réservations** : Exemples de réservations existantes

## API Endpoints

- `GET /events` - Liste des événements
- `GET /events/:id` - Détails d'un événement
- `POST /events` - Créer un événement
- `PUT /events/:id` - Modifier un événement
- `DELETE /events/:id` - Supprimer un événement

- `GET /reservations` - Liste des réservations
- `POST /reservations` - Créer une réservation
- `GET /reservations?eventId=X` - Réservations pour un événement

- `GET /users` - Liste des utilisateurs
- `POST /users` - Créer un compte utilisateur

## Fonctionnalités

- ✅ Authentification utilisateur
- ✅ Gestion des événements
- ✅ Système de réservation
- ✅ Interface responsive avec Bootstrap
- ✅ Routing Angular
- ✅ Services HTTP avec json-server

## Technologies Utilisées

- **Frontend** : Angular 19, Bootstrap 5, RxJS
- **Backend simulé** : json-server
- **Langage** : TypeScript
- **Styling** : SCSS
