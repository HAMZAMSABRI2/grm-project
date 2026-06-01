# GRM — Base de données PostgreSQL

## Fichiers

| Fichier | Description |
|---------|-------------|
| `00_create_db.sql` | Création de la base et de l'utilisateur (superuser requis) |
| `01_schema.sql` | DDL complet : tables, index, contraintes, vues |
| `02_data.sql` | Données initiales de démonstration |
| `03_queries.sql` | Requêtes utiles pour le développement et les rapports |
| `04_migrations.sql` | Template pour les migrations futures |

## Installation rapide

### Option A — Docker (recommandé)
Le `docker-compose.yml` à la racine du projet crée automatiquement la base.
Spring Boot (`ddl-auto=update`) génère les tables au premier démarrage.
Les données de démo sont injectées par `DataInitializer.java`.

### Option B — Installation manuelle

```bash
# 1. Créer la base (en tant que superuser postgres)
psql -U postgres -f 00_create_db.sql

# 2. Créer le schéma
psql -U grm_user -d grm_db -f 01_schema.sql

# 3. Insérer les données de démonstration
psql -U grm_user -d grm_db -f 02_data.sql
```

### Option C — psql interactif
```bash
psql -U grm_user -d grm_db
\i 01_schema.sql
\i 02_data.sql
```

## Modèle de données

```
utilisateurs (base)
├── enseignants
├── chefs_departement
├── responsables
└── techniciens

fournisseurs

appels_offre
├── besoins_ressource
└── offres
    └── lignes_offre

ressources (base)
├── ordinateurs
└── imprimantes

affectations  (lie ressources ↔ utilisateurs/departements)
pannes        (lie ressources ↔ utilisateurs + techniciens)
```

## Comptes de démonstration

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Responsable | responsable@faculte.ma | password123 |
| Chef Dept. Informatique | chef@faculte.ma | password123 |
| Chef Dept. Maths | chef2@faculte.ma | password123 |
| Enseignant Informatique | enseignant@faculte.ma | password123 |
| Enseignant Maths | enseignant2@faculte.ma | password123 |
| Technicien | technicien@faculte.ma | password123 |

## Règles métier enforced en base

- `UNIQUE (appel_offre_id, fournisseur_id)` sur `offres` → un fournisseur = une offre par AO
- `CHECK (date_fin >= date_debut)` sur `appels_offre`
- `CHECK` sur `affectations` → type PERSONNE requiert personne_id, type DEPARTEMENT requiert departement
- `CHECK (quantite >= 1)` sur besoins et lignes d'offre
- Index partiel sur `affectations WHERE actif = TRUE` pour les performances

## Vues disponibles

| Vue | Description |
|-----|-------------|
| `vue_ressources_affectees` | Ressources avec affectation active, personne et fournisseur |
| `vue_tableau_de_bord` | Statistiques globales (AO ouverts, pannes, ressources, etc.) |
| `vue_offres_comparaison` | Offres par AO avec rang par prix croissant (aide au choix moins-disant) |
