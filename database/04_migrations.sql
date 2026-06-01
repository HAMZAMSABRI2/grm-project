-- ============================================================
--  GRM — Script de migration (évolutions futures)
--  Numéroter chaque migration : V1.1, V1.2, etc.
-- ============================================================

-- ============================================================
--  V1.0 → V1.1 : Ajout colonne téléphone sur utilisateurs
-- ============================================================
-- ALTER TABLE utilisateurs ADD COLUMN IF NOT EXISTS telephone VARCHAR(30);

-- ============================================================
--  V1.1 → V1.2 : Ajout table notifications
-- ============================================================
-- CREATE TABLE IF NOT EXISTS notifications (
--     id          BIGSERIAL    PRIMARY KEY,
--     destinataire_email VARCHAR(255) NOT NULL,
--     sujet       VARCHAR(500) NOT NULL,
--     corps       TEXT,
--     envoye      BOOLEAN      NOT NULL DEFAULT FALSE,
--     created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
-- );

-- ============================================================
--  V1.2 → V1.3 : Index full-text sur ressources
-- ============================================================
-- CREATE INDEX IF NOT EXISTS idx_ressources_marque_trgm
--     ON ressources USING GIN (marque gin_trgm_ops);

-- ============================================================
--  Ajouter ici les prochaines migrations...
-- ============================================================
