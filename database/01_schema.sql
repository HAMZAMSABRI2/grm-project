-- ============================================================
--  GRM — Script DDL complet (schéma)
--  Compatible PostgreSQL 13+
--  Hibernate ddl-auto=update génère automatiquement ces tables
--  Ce script permet une création manuelle propre
-- ============================================================

SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;

-- ============================================================
--  EXTENSIONS
-- ============================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- pour la recherche full-text

-- ============================================================
--  DROP (ordre inverse des dépendances)
-- ============================================================
DROP TABLE IF EXISTS pannes           CASCADE;
DROP TABLE IF EXISTS affectations     CASCADE;
DROP TABLE IF EXISTS imprimantes      CASCADE;
DROP TABLE IF EXISTS ordinateurs      CASCADE;
DROP TABLE IF EXISTS ressources       CASCADE;
DROP TABLE IF EXISTS lignes_offre     CASCADE;
DROP TABLE IF EXISTS offres           CASCADE;
DROP TABLE IF EXISTS besoins_ressource CASCADE;
DROP TABLE IF EXISTS appels_offre     CASCADE;
DROP TABLE IF EXISTS fournisseurs     CASCADE;
DROP TABLE IF EXISTS techniciens      CASCADE;
DROP TABLE IF EXISTS responsables     CASCADE;
DROP TABLE IF EXISTS chefs_departement CASCADE;
DROP TABLE IF EXISTS enseignants      CASCADE;
DROP TABLE IF EXISTS utilisateurs     CASCADE;

-- ============================================================
--  ENUMS (types PostgreSQL natifs)
-- ============================================================
DROP TYPE IF EXISTS role_enum              CASCADE;
DROP TYPE IF EXISTS type_ressource_enum    CASCADE;
DROP TYPE IF EXISTS statut_ao_enum         CASCADE;
DROP TYPE IF EXISTS statut_offre_enum      CASCADE;
DROP TYPE IF EXISTS frequence_panne_enum   CASCADE;
DROP TYPE IF EXISTS ordre_panne_enum       CASCADE;
DROP TYPE IF EXISTS type_affectation_enum  CASCADE;
DROP TYPE IF EXISTS statut_besoins_enum    CASCADE;

CREATE TYPE role_enum             AS ENUM ('RESPONSABLE','CHEF_DEPARTEMENT','ENSEIGNANT','FOURNISSEUR','TECHNICIEN');
CREATE TYPE type_ressource_enum   AS ENUM ('ORDINATEUR','IMPRIMANTE');
CREATE TYPE statut_ao_enum        AS ENUM ('OUVERT','FERME','ANNULE','SELECTIONNE');
CREATE TYPE statut_offre_enum     AS ENUM ('EN_ATTENTE','ACCEPTEE','REJETEE','ELIMINEE');
CREATE TYPE frequence_panne_enum  AS ENUM ('RARE','FREQUENTE','PERMANENTE');
CREATE TYPE ordre_panne_enum      AS ENUM ('MATERIEL','LOGICIEL');
CREATE TYPE type_affectation_enum AS ENUM ('PERSONNE','DEPARTEMENT');
CREATE TYPE statut_besoins_enum   AS ENUM ('EN_ATTENTE','ENVOYE','TRAITE');

-- ============================================================
--  TABLE : utilisateurs  (classe de base — héritage JPA JOINED)
-- ============================================================
CREATE TABLE utilisateurs (
    id           BIGSERIAL       PRIMARY KEY,
    nom          VARCHAR(100)    NOT NULL,
    prenom       VARCHAR(100)    NOT NULL,
    email        VARCHAR(255)    NOT NULL UNIQUE,
    mot_de_passe VARCHAR(255)    NOT NULL,
    role         role_enum       NOT NULL,
    actif        BOOLEAN         NOT NULL DEFAULT TRUE,
    created_at   TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_utilisateurs_email ON utilisateurs(email);
CREATE INDEX idx_utilisateurs_role  ON utilisateurs(role);

COMMENT ON TABLE utilisateurs IS 'Table de base pour tous les acteurs du système (héritage JPA JOINED)';

-- ============================================================
--  SOUS-TABLES utilisateurs
-- ============================================================
CREATE TABLE enseignants (
    utilisateur_id BIGINT       PRIMARY KEY REFERENCES utilisateurs(id) ON DELETE CASCADE,
    departement    VARCHAR(150) NOT NULL,
    specialite     VARCHAR(150)
);

CREATE TABLE chefs_departement (
    utilisateur_id BIGINT       PRIMARY KEY REFERENCES utilisateurs(id) ON DELETE CASCADE,
    departement    VARCHAR(150) NOT NULL
);

CREATE TABLE responsables (
    utilisateur_id BIGINT       PRIMARY KEY REFERENCES utilisateurs(id) ON DELETE CASCADE,
    bureau         VARCHAR(100)
);

CREATE TABLE techniciens (
    utilisateur_id BIGINT       PRIMARY KEY REFERENCES utilisateurs(id) ON DELETE CASCADE,
    specialite     VARCHAR(150)
);

-- ============================================================
--  TABLE : fournisseurs  (entité indépendante)
-- ============================================================
CREATE TABLE fournisseurs (
    id              BIGSERIAL    PRIMARY KEY,
    nom_societe     VARCHAR(200) NOT NULL UNIQUE,
    email           VARCHAR(255) NOT NULL UNIQUE,
    mot_de_passe    VARCHAR(255) NOT NULL,
    lieu            VARCHAR(200),
    adresse         VARCHAR(500),
    site_internet   VARCHAR(255),
    gerant          VARCHAR(200),
    telephone       VARCHAR(30),
    liste_noire     BOOLEAN      NOT NULL DEFAULT FALSE,
    motif_liste_noire TEXT,
    created_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_fournisseurs_email       ON fournisseurs(email);
CREATE INDEX idx_fournisseurs_liste_noire ON fournisseurs(liste_noire);

COMMENT ON TABLE fournisseurs IS 'Sociétés fournisseurs. Peuvent s''inscrire librement et soumettre des offres.';

-- ============================================================
--  TABLE : appels_offre
-- ============================================================
CREATE TABLE appels_offre (
    id              BIGSERIAL      PRIMARY KEY,
    reference       VARCHAR(50)    NOT NULL UNIQUE,
    date_debut      DATE           NOT NULL,
    date_fin        DATE           NOT NULL,
    statut          statut_ao_enum NOT NULL DEFAULT 'OUVERT',
    description     TEXT,
    responsable_id  BIGINT         REFERENCES utilisateurs(id),
    created_at      TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_ao_dates CHECK (date_fin >= date_debut)
);

CREATE INDEX idx_ao_statut        ON appels_offre(statut);
CREATE INDEX idx_ao_responsable   ON appels_offre(responsable_id);
CREATE INDEX idx_ao_created       ON appels_offre(created_at DESC);

COMMENT ON TABLE appels_offre IS 'Appels d''offre publiés par le responsable. Regroupe les besoins de tous les départements.';

-- ============================================================
--  TABLE : besoins_ressource
-- ============================================================
CREATE TABLE besoins_ressource (
    id                  BIGSERIAL             PRIMARY KEY,
    type_ressource      type_ressource_enum   NOT NULL,
    marque              VARCHAR(100),
    cpu                 VARCHAR(150),
    ram                 VARCHAR(100),
    disque_dur          VARCHAR(150),
    ecran               VARCHAR(100),
    vitesse_impression  INTEGER,              -- ppm (imprimante)
    resolution          VARCHAR(50),          -- dpi (imprimante)
    justification       TEXT,
    quantite            INTEGER               NOT NULL DEFAULT 1,
    statut              statut_besoins_enum   NOT NULL DEFAULT 'EN_ATTENTE',
    departement         VARCHAR(150),
    demandeur_id        BIGINT                REFERENCES utilisateurs(id),
    appel_offre_id      BIGINT                REFERENCES appels_offre(id),

    CONSTRAINT chk_besoin_quantite CHECK (quantite >= 1)
);

CREATE INDEX idx_besoins_demandeur   ON besoins_ressource(demandeur_id);
CREATE INDEX idx_besoins_departement ON besoins_ressource(departement);
CREATE INDEX idx_besoins_statut      ON besoins_ressource(statut);
CREATE INDEX idx_besoins_ao          ON besoins_ressource(appel_offre_id);

COMMENT ON TABLE besoins_ressource IS 'Besoins exprimés par les enseignants et chefs de département, regroupés dans un appel d''offre.';

-- ============================================================
--  TABLE : offres
-- ============================================================
CREATE TABLE offres (
    id               BIGSERIAL         PRIMARY KEY,
    appel_offre_id   BIGINT            NOT NULL REFERENCES appels_offre(id),
    fournisseur_id   BIGINT            NOT NULL REFERENCES fournisseurs(id),
    date_livraison   DATE              NOT NULL,
    duree_garantie   INTEGER           NOT NULL,   -- mois
    prix_total       NUMERIC(15,2),
    statut           statut_offre_enum NOT NULL DEFAULT 'EN_ATTENTE',
    motif_rejet      VARCHAR(500),
    created_at       TIMESTAMP         NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Un fournisseur ne peut soumettre qu'une offre par AO
    CONSTRAINT uq_offre_ao_fournisseur UNIQUE (appel_offre_id, fournisseur_id),
    CONSTRAINT chk_offre_garantie      CHECK (duree_garantie > 0),
    CONSTRAINT chk_offre_prix          CHECK (prix_total IS NULL OR prix_total >= 0)
);

CREATE INDEX idx_offres_ao         ON offres(appel_offre_id);
CREATE INDEX idx_offres_fournisseur ON offres(fournisseur_id);
CREATE INDEX idx_offres_statut     ON offres(statut);

COMMENT ON TABLE offres IS 'Propositions soumises par les fournisseurs en réponse à un appel d''offre.';

-- ============================================================
--  TABLE : lignes_offre  (détail des articles par offre)
-- ============================================================
CREATE TABLE lignes_offre (
    id               BIGSERIAL           PRIMARY KEY,
    offre_id         BIGINT              NOT NULL REFERENCES offres(id) ON DELETE CASCADE,
    type_ressource   type_ressource_enum NOT NULL,
    marque           VARCHAR(100),
    quantite         INTEGER             NOT NULL DEFAULT 1,
    prix_unitaire    NUMERIC(12,2),
    duree_garantie   INTEGER,

    CONSTRAINT chk_ligne_quantite CHECK (quantite >= 1),
    CONSTRAINT chk_ligne_prix     CHECK (prix_unitaire IS NULL OR prix_unitaire >= 0)
);

CREATE INDEX idx_lignes_offre ON lignes_offre(offre_id);

-- ============================================================
--  TABLE : ressources  (classe de base — héritage JPA JOINED)
-- ============================================================
CREATE TABLE ressources (
    id               BIGSERIAL           PRIMARY KEY,
    num_inventaire   VARCHAR(100)        NOT NULL UNIQUE,
    type_ressource   type_ressource_enum NOT NULL,
    marque           VARCHAR(100)        NOT NULL,
    duree_garantie   INTEGER             NOT NULL DEFAULT 0,   -- mois restants
    fournisseur_id   BIGINT              REFERENCES fournisseurs(id),
    offre_id         BIGINT              REFERENCES offres(id),
    created_at       TIMESTAMP           NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_ressources_num_inv    ON ressources(num_inventaire);
CREATE INDEX idx_ressources_type       ON ressources(type_ressource);
CREATE INDEX idx_ressources_fournisseur ON ressources(fournisseur_id);

COMMENT ON TABLE ressources IS 'Inventaire de toutes les ressources matérielles de la faculté.';

-- ============================================================
--  SOUS-TABLES ressources
-- ============================================================
CREATE TABLE ordinateurs (
    ressource_id BIGINT       PRIMARY KEY REFERENCES ressources(id) ON DELETE CASCADE,
    cpu          VARCHAR(150),
    ram          VARCHAR(100),
    disque_dur   VARCHAR(150),
    ecran        VARCHAR(100)
);

COMMENT ON TABLE ordinateurs IS 'Caractéristiques spécifiques aux ordinateurs (CPU, RAM, disque, écran).';

CREATE TABLE imprimantes (
    ressource_id        BIGINT       PRIMARY KEY REFERENCES ressources(id) ON DELETE CASCADE,
    vitesse_impression  INTEGER,    -- ppm
    resolution          VARCHAR(50) -- dpi
);

COMMENT ON TABLE imprimantes IS 'Caractéristiques spécifiques aux imprimantes. Pannes uniquement d''ordre matériel.';

-- ============================================================
--  TABLE : affectations
-- ============================================================
CREATE TABLE affectations (
    id                BIGSERIAL             PRIMARY KEY,
    ressource_id      BIGINT                NOT NULL REFERENCES ressources(id),
    type              type_affectation_enum NOT NULL,
    personne_id       BIGINT                REFERENCES utilisateurs(id),
    departement       VARCHAR(150),
    actif             BOOLEAN               NOT NULL DEFAULT TRUE,
    date_affectation  TIMESTAMP             NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_affectation_cible CHECK (
        (type = 'PERSONNE'    AND personne_id IS NOT NULL) OR
        (type = 'DEPARTEMENT' AND departement IS NOT NULL)
    )
);

CREATE INDEX idx_affectations_ressource  ON affectations(ressource_id);
CREATE INDEX idx_affectations_personne   ON affectations(personne_id);
CREATE INDEX idx_affectations_departement ON affectations(departement);
CREATE INDEX idx_affectations_actif      ON affectations(actif);

COMMENT ON TABLE affectations IS 'Lie chaque ressource à une personne ou un département. Une seule affectation active par ressource.';

-- ============================================================
--  TABLE : pannes
-- ============================================================
CREATE TABLE pannes (
    id                    BIGSERIAL           PRIMARY KEY,
    ressource_id          BIGINT              NOT NULL REFERENCES ressources(id),
    signale_par_id        BIGINT              REFERENCES utilisateurs(id),
    description           TEXT                NOT NULL,
    date_apparition       DATE,
    frequence             frequence_panne_enum,
    ordre                 ordre_panne_enum,
    traitee               BOOLEAN             NOT NULL DEFAULT FALSE,
    constats              TEXT,
    technicien_id         BIGINT              REFERENCES utilisateurs(id),
    decision_responsable  TEXT,
    created_at            TIMESTAMP           NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_pannes_ressource   ON pannes(ressource_id);
CREATE INDEX idx_pannes_signale_par ON pannes(signale_par_id);
CREATE INDEX idx_pannes_technicien  ON pannes(technicien_id);
CREATE INDEX idx_pannes_traitee     ON pannes(traitee);

COMMENT ON TABLE pannes IS 'Signalements de pannes. Les imprimantes ne peuvent avoir que des pannes matérielles.';

-- ============================================================
--  VUE : vue_ressources_affectees
-- ============================================================
CREATE OR REPLACE VIEW vue_ressources_affectees AS
SELECT
    r.id,
    r.num_inventaire,
    r.type_ressource,
    r.marque,
    r.duree_garantie,
    a.type              AS type_affectation,
    u.nom               AS personne_nom,
    u.prenom            AS personne_prenom,
    u.email             AS personne_email,
    a.departement,
    a.date_affectation,
    f.nom_societe       AS fournisseur
FROM ressources r
LEFT JOIN affectations a ON a.ressource_id = r.id AND a.actif = TRUE
LEFT JOIN utilisateurs u ON u.id = a.personne_id
LEFT JOIN fournisseurs f ON f.id = r.fournisseur_id;

COMMENT ON VIEW vue_ressources_affectees IS 'Vue consolidée des ressources avec leurs affectations actives.';

-- ============================================================
--  VUE : vue_tableau_de_bord
-- ============================================================
CREATE OR REPLACE VIEW vue_tableau_de_bord AS
SELECT
    (SELECT COUNT(*) FROM appels_offre WHERE statut = 'OUVERT')                AS ao_ouverts,
    (SELECT COUNT(*) FROM appels_offre)                                        AS ao_total,
    (SELECT COUNT(*) FROM ressources)                                          AS ressources_total,
    (SELECT COUNT(*) FROM affectations WHERE actif = TRUE)                     AS ressources_affectees,
    (SELECT COUNT(*) FROM fournisseurs WHERE liste_noire = FALSE)              AS fournisseurs_actifs,
    (SELECT COUNT(*) FROM fournisseurs WHERE liste_noire = TRUE)               AS fournisseurs_liste_noire,
    (SELECT COUNT(*) FROM pannes WHERE traitee = FALSE)                        AS pannes_en_cours,
    (SELECT COUNT(*) FROM pannes)                                              AS pannes_total,
    (SELECT COUNT(*) FROM besoins_ressource WHERE statut = 'EN_ATTENTE')       AS besoins_en_attente,
    (SELECT COUNT(*) FROM offres WHERE statut = 'EN_ATTENTE')                  AS offres_en_attente;

COMMENT ON VIEW vue_tableau_de_bord IS 'Statistiques globales pour le tableau de bord du responsable.';

-- ============================================================
--  VUE : vue_offres_comparaison  (aide à choisir le moins-disant)
-- ============================================================
CREATE OR REPLACE VIEW vue_offres_comparaison AS
SELECT
    o.id                AS offre_id,
    ao.reference        AS ao_reference,
    ao.statut           AS ao_statut,
    f.nom_societe,
    f.liste_noire,
    o.prix_total,
    o.date_livraison,
    o.duree_garantie,
    o.statut            AS offre_statut,
    RANK() OVER (
        PARTITION BY o.appel_offre_id
        ORDER BY o.prix_total ASC NULLS LAST
    )                   AS rang_prix
FROM offres o
JOIN appels_offre ao ON ao.id = o.appel_offre_id
JOIN fournisseurs f  ON f.id  = o.fournisseur_id;

COMMENT ON VIEW vue_offres_comparaison IS 'Compare les offres par AO et classe les fournisseurs par prix croissant.';
