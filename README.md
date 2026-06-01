# GRM — Gestion des Ressources Matérielles

Application complète de gestion des ressources matérielles d'une faculté.

## Stack technique
- **Backend** : Spring Boot 3.2 (Java 17) + Spring Security + JWT
- **Frontend** : React 18 + Tailwind CSS + Vite
- **Base de données** : PostgreSQL 15
- **Conteneurisation** : Docker + Docker Compose

## Architecture
```
grm-project/
├── backend/                    # API REST Spring Boot
│   ├── src/main/java/ma/faculte/grm/
│   │   ├── config/             # SecurityConfig, DataInitializer
│   │   ├── controller/         # REST Controllers (Auth, AO, Ressources, ...)
│   │   ├── dto/                # Request/Response DTOs
│   │   ├── entity/             # JPA Entities
│   │   ├── enums/              # Enumerations
│   │   ├── exception/          # Global exception handler
│   │   ├── repository/         # Spring Data JPA Repositories
│   │   ├── security/           # JWT, UserDetails, Filter
│   │   └── service/            # Business logic
│   └── src/main/resources/
│       └── application.properties
├── frontend/                   # React + Tailwind
│   └── src/
│       ├── components/         # Layout, Common components
│       ├── context/            # AuthContext (JWT state)
│       ├── pages/              # Pages par fonctionnalité
│       └── services/           # Appels API axios
├── docker-compose.yml
└── README.md
```

## Lancer le projet

### Option 1 — Docker Compose (recommandé)
```bash
docker-compose up --build
```
- Frontend : http://localhost:3000
- Backend API : http://localhost:8080/api

### Option 2 — Développement local

**Base de données PostgreSQL :**
```bash
docker run -d --name grm-postgres \
  -e POSTGRES_DB=grm_db \
  -e POSTGRES_USER=grm_user \
  -e POSTGRES_PASSWORD=grm_password \
  -p 5432:5432 postgres:15
```

**Backend :**
```bash
cd backend
mvn spring-boot:run
```

**Frontend :**
```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

## Comptes de test (créés automatiquement)

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Responsable | responsable@faculte.ma | password123 |
| Chef département | chef@faculte.ma | password123 |
| Enseignant | enseignant@faculte.ma | password123 |
| Technicien | technicien@faculte.ma | password123 |

Les fournisseurs s'inscrivent via **POST /api/fournisseurs/register** ou via une page dédiée.

## API Endpoints principaux

| Méthode | URL | Rôle | Description |
|---------|-----|------|-------------|
| POST | /api/auth/login | Public | Connexion |
| POST | /api/fournisseurs/register | Public | Inscription fournisseur |
| GET/POST | /api/appels-offre | RESPONSABLE | Gestion AO |
| GET | /api/appels-offre/ouverts | Tous | AO ouverts |
| POST | /api/appels-offre/offres | FOURNISSEUR | Soumettre offre |
| POST | /api/appels-offre/offres/{id}/selectionner | RESPONSABLE | Sélectionner offre |
| GET/POST | /api/ressources | RESPONSABLE | Gestion ressources |
| POST | /api/ressources/affectations | RESPONSABLE | Affecter ressource |
| POST | /api/maintenance/pannes | ENSEIGNANT | Signaler panne |
| PUT | /api/maintenance/pannes/{id}/constat | TECHNICIEN | Rédiger constat |
| PUT | /api/maintenance/pannes/{id}/decision | RESPONSABLE | Décision maintenance |
| GET/POST | /api/besoins | ENSEIGNANT/CHEF | Besoins en ressources |
| GET | /api/fournisseurs | RESPONSABLE | Liste fournisseurs |
| POST | /api/fournisseurs/{id}/liste-noire | RESPONSABLE | Liste noire |

## Fonctionnalités implémentées

### ✅ Authentification & Sécurité
- JWT stateless, RBAC par rôle
- 5 rôles : RESPONSABLE, CHEF_DEPARTEMENT, ENSEIGNANT, FOURNISSEUR, TECHNICIEN
- Comptes de démo créés automatiquement au démarrage

### ✅ Appels d'offre
- Création et publication d'AO (référence auto)
- Soumission d'offres par les fournisseurs avec lignes détaillées
- Élimination des mauvais fournisseurs avec motif
- Sélection du fournisseur moins-disant
- Notifications email automatiques (acceptation/rejet)

### ✅ Ressources matérielles
- Inventaire complet (Ordinateur / Imprimante) avec code inventaire
- Héritage JPA : Ordinateur (CPU, RAM, disque, écran) + Imprimante (vitesse, résolution)
- Affectation à une personne ou un département
- CRUD complet (modifier, supprimer, changer affectation)

### ✅ Besoins en ressources
- Soumission de besoins par les enseignants et chefs
- Rattachement des besoins à un appel d'offre
- Notification automatique des affectations prévues

### ✅ Maintenance
- Signalement de panne par les enseignants
- Règle : pannes imprimantes = ordre matériel uniquement
- Rédaction du constat par le technicien (description, fréquence, ordre)
- Décision du responsable (réparation/remplacement/interne/rebut)

### ✅ Gestion fournisseurs
- Inscription libre des fournisseurs
- Liste noire avec motif + notification
- Réhabilitation possible
