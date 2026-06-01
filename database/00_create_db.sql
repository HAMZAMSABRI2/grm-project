-- ============================================================
--  GRM — Gestion des Ressources Matérielles
--  Script d'initialisation de la base de données PostgreSQL
--  À exécuter une seule fois avant le premier démarrage
-- ============================================================

-- Créer la base et l'utilisateur (à exécuter en tant que superuser)
-- psql -U postgres -f 00_create_db.sql

CREATE DATABASE grm_db
    WITH ENCODING = 'UTF8'
    LC_COLLATE = 'fr_FR.UTF-8'
    LC_CTYPE   = 'fr_FR.UTF-8'
    TEMPLATE   = template0;

CREATE USER grm_user WITH PASSWORD 'grm_password';

GRANT ALL PRIVILEGES ON DATABASE grm_db TO grm_user;

-- Se connecter à grm_db ensuite pour exécuter 01_schema.sql et 02_data.sql
\connect grm_db
GRANT ALL ON SCHEMA public TO grm_user;
