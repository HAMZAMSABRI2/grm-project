-- ============================================================
--  GRM — Script de données initiales (seed)
--  Mots de passe : tous = 'password123' (BCrypt)
--  Hash BCrypt généré avec strength=10
-- ============================================================

BEGIN;

-- ============================================================
--  UTILISATEURS  (mots de passe : password123)
-- ============================================================
-- BCrypt hash de 'password123'
-- $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy

INSERT INTO utilisateurs (nom, prenom, email, mot_de_passe, role, actif) VALUES
('Admin',    'Responsable', 'responsable@faculte.ma', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'RESPONSABLE',       TRUE),
('Alami',    'Mohammed',    'chef@faculte.ma',         '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'CHEF_DEPARTEMENT',  TRUE),
('Benali',   'Fatima',      'enseignant@faculte.ma',   '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ENSEIGNANT',        TRUE),
('Idrissi',  'Karim',       'technicien@faculte.ma',   '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'TECHNICIEN',        TRUE),
('Cherkaoui','Youssef',     'enseignant2@faculte.ma',  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ENSEIGNANT',        TRUE),
('Ziani',    'Nadia',       'chef2@faculte.ma',        '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'CHEF_DEPARTEMENT',  TRUE),
('Tazi',     'Omar',        'technicien2@faculte.ma',  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'TECHNICIEN',        TRUE);

-- Sous-tables
INSERT INTO responsables (utilisateur_id, bureau)
SELECT id, 'Bureau A1 — Bâtiment Administration' FROM utilisateurs WHERE email = 'responsable@faculte.ma';

INSERT INTO chefs_departement (utilisateur_id, departement)
SELECT id, 'Informatique' FROM utilisateurs WHERE email = 'chef@faculte.ma';

INSERT INTO chefs_departement (utilisateur_id, departement)
SELECT id, 'Mathématiques' FROM utilisateurs WHERE email = 'chef2@faculte.ma';

INSERT INTO enseignants (utilisateur_id, departement, specialite)
SELECT id, 'Informatique', 'Génie Logiciel' FROM utilisateurs WHERE email = 'enseignant@faculte.ma';

INSERT INTO enseignants (utilisateur_id, departement, specialite)
SELECT id, 'Mathématiques', 'Algèbre' FROM utilisateurs WHERE email = 'enseignant2@faculte.ma';

INSERT INTO techniciens (utilisateur_id, specialite)
SELECT id, 'Matériel informatique' FROM utilisateurs WHERE email = 'technicien@faculte.ma';

INSERT INTO techniciens (utilisateur_id, specialite)
SELECT id, 'Réseaux et systèmes' FROM utilisateurs WHERE email = 'technicien2@faculte.ma';

-- ============================================================
--  FOURNISSEURS
-- ============================================================
INSERT INTO fournisseurs (nom_societe, email, mot_de_passe, lieu, adresse, site_internet, gerant, telephone, liste_noire) VALUES
('TechMaroc SARL',    'contact@techmaroc.ma',    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
 'Casablanca', '42 Boulevard Zerktouni, Casablanca', 'www.techmaroc.ma',    'Hassan Benchekroun', '+212522345678', FALSE),
('InfoSys Maroc',     'info@infosys.ma',         '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
 'Rabat',      '15 Avenue Mohammed V, Rabat',      'www.infosys.ma',      'Salma Lahlou',       '+212537654321', FALSE),
('Digit Solutions',   'contact@digitsol.ma',     '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
 'Marrakech',  '8 Rue Ibn Khaldoun, Guéliz',        'www.digitsol.ma',     'Amine Fassi',        '+212524112233', FALSE),
('DataPro Fès',       'ventes@datapro.ma',       '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
 'Fès',        '27 Rue Allal Ben Abdallah, Fès',    'www.datapro.ma',      'Zineb Chraibi',      '+212535778899', TRUE);

-- Mettre à jour le motif liste noire pour DataPro
UPDATE fournisseurs SET motif_liste_noire = 'Livraison non conforme sur AO-2024-002 — matériel substitué sans accord'
WHERE nom_societe = 'DataPro Fès';

-- ============================================================
--  APPELS D'OFFRE
-- ============================================================
INSERT INTO appels_offre (reference, date_debut, date_fin, statut, description, responsable_id)
SELECT
    'AO-2025-001',
    '2025-01-10',
    '2025-02-10',
    'SELECTIONNE',
    'Acquisition de matériel informatique pour les départements Informatique et Mathématiques — Lot 1 : ordinateurs bureautique',
    id
FROM utilisateurs WHERE email = 'responsable@faculte.ma';

INSERT INTO appels_offre (reference, date_debut, date_fin, statut, description, responsable_id)
SELECT
    'AO-2025-002',
    '2025-03-01',
    '2025-04-15',
    'OUVERT',
    'Renouvellement des imprimantes et acquisition de nouveaux postes de travail — Lot 2 : périphériques',
    id
FROM utilisateurs WHERE email = 'responsable@faculte.ma';

INSERT INTO appels_offre (reference, date_debut, date_fin, statut, description, responsable_id)
SELECT
    'AO-2025-003',
    '2025-05-01',
    '2025-06-30',
    'OUVERT',
    'Équipement de la nouvelle salle informatique — 30 postes + serveur NAS',
    id
FROM utilisateurs WHERE email = 'responsable@faculte.ma';

-- ============================================================
--  BESOINS RESSOURCES
-- ============================================================
INSERT INTO besoins_ressource (type_ressource, marque, cpu, ram, disque_dur, ecran, justification, quantite, statut, departement, demandeur_id, appel_offre_id)
SELECT
    'ORDINATEUR', 'Dell', 'Intel Core i7-12e Gen', '16 GB DDR4', '512 GB SSD NVMe', '24 pouces Full HD',
    'Remplacement des postes de travail obsolètes du bureau 204 — plus de 7 ans de service',
    2, 'ENVOYE', 'Informatique',
    u.id, ao.id
FROM utilisateurs u, appels_offre ao
WHERE u.email = 'enseignant@faculte.ma' AND ao.reference = 'AO-2025-001';

INSERT INTO besoins_ressource (type_ressource, marque, vitesse_impression, resolution, justification, quantite, statut, departement, demandeur_id, appel_offre_id)
SELECT
    'IMPRIMANTE', 'HP', 30, '1200 DPI',
    'L''imprimante actuelle est en panne permanente depuis 3 mois',
    1, 'ENVOYE', 'Informatique',
    u.id, ao.id
FROM utilisateurs u, appels_offre ao
WHERE u.email = 'chef@faculte.ma' AND ao.reference = 'AO-2025-001';

INSERT INTO besoins_ressource (type_ressource, marque, cpu, ram, disque_dur, ecran, justification, quantite, statut, departement, demandeur_id)
SELECT
    'ORDINATEUR', 'HP', 'Intel Core i5', '8 GB', '256 GB SSD', '22 pouces',
    'Équipement des nouveaux bureaux du département Mathématiques',
    4, 'EN_ATTENTE', 'Mathématiques', id
FROM utilisateurs WHERE email = 'enseignant2@faculte.ma';

-- ============================================================
--  OFFRES  (pour AO-2025-001 déjà sélectionné)
-- ============================================================
-- Offre acceptée : TechMaroc
INSERT INTO offres (appel_offre_id, fournisseur_id, date_livraison, duree_garantie, prix_total, statut, created_at)
SELECT ao.id, f.id, '2025-02-28', 24, 45000.00, 'ACCEPTEE', '2025-01-20 10:00:00'
FROM appels_offre ao, fournisseurs f
WHERE ao.reference = 'AO-2025-001' AND f.nom_societe = 'TechMaroc SARL';

-- Offre rejetée : InfoSys
INSERT INTO offres (appel_offre_id, fournisseur_id, date_livraison, duree_garantie, prix_total, statut, motif_rejet, created_at)
SELECT ao.id, f.id, '2025-03-10', 12, 52000.00, 'REJETEE', 'Une autre offre a été sélectionnée', '2025-01-21 14:30:00'
FROM appels_offre ao, fournisseurs f
WHERE ao.reference = 'AO-2025-001' AND f.nom_societe = 'InfoSys Maroc';

-- Offre rejetée : Digit Solutions
INSERT INTO offres (appel_offre_id, fournisseur_id, date_livraison, duree_garantie, prix_total, statut, motif_rejet, created_at)
SELECT ao.id, f.id, '2025-02-20', 18, 48500.00, 'REJETEE', 'Une autre offre a été sélectionnée', '2025-01-22 09:15:00'
FROM appels_offre ao, fournisseurs f
WHERE ao.reference = 'AO-2025-001' AND f.nom_societe = 'Digit Solutions';

-- Lignes de l'offre acceptée
INSERT INTO lignes_offre (offre_id, type_ressource, marque, quantite, prix_unitaire, duree_garantie)
SELECT o.id, 'ORDINATEUR', 'Dell Optiplex 7010', 2, 18000.00, 24
FROM offres o
JOIN fournisseurs f ON f.id = o.fournisseur_id
WHERE f.nom_societe = 'TechMaroc SARL';

INSERT INTO lignes_offre (offre_id, type_ressource, marque, quantite, prix_unitaire, duree_garantie)
SELECT o.id, 'IMPRIMANTE', 'HP LaserJet Pro 4001n', 1, 9000.00, 24
FROM offres o
JOIN fournisseurs f ON f.id = o.fournisseur_id
WHERE f.nom_societe = 'TechMaroc SARL';

-- Offre en attente pour AO-2025-002
INSERT INTO offres (appel_offre_id, fournisseur_id, date_livraison, duree_garantie, prix_total, statut)
SELECT ao.id, f.id, '2025-05-30', 24, 38000.00, 'EN_ATTENTE'
FROM appels_offre ao, fournisseurs f
WHERE ao.reference = 'AO-2025-002' AND f.nom_societe = 'TechMaroc SARL';

INSERT INTO offres (appel_offre_id, fournisseur_id, date_livraison, duree_garantie, prix_total, statut)
SELECT ao.id, f.id, '2025-06-15', 12, 35500.00, 'EN_ATTENTE'
FROM appels_offre ao, fournisseurs f
WHERE ao.reference = 'AO-2025-002' AND f.nom_societe = 'Digit Solutions';

-- ============================================================
--  RESSOURCES  (livrées suite à AO-2025-001)
-- ============================================================
INSERT INTO ressources (num_inventaire, type_ressource, marque, duree_garantie, fournisseur_id, offre_id)
SELECT 'INV-2025-001', 'ORDINATEUR', 'Dell', 24, f.id, o.id
FROM fournisseurs f
JOIN offres o ON o.fournisseur_id = f.id
JOIN appels_offre ao ON ao.id = o.appel_offre_id
WHERE f.nom_societe = 'TechMaroc SARL' AND ao.reference = 'AO-2025-001' AND o.statut = 'ACCEPTEE';

INSERT INTO ressources (num_inventaire, type_ressource, marque, duree_garantie, fournisseur_id, offre_id)
SELECT 'INV-2025-002', 'ORDINATEUR', 'Dell', 24, f.id, o.id
FROM fournisseurs f
JOIN offres o ON o.fournisseur_id = f.id
JOIN appels_offre ao ON ao.id = o.appel_offre_id
WHERE f.nom_societe = 'TechMaroc SARL' AND ao.reference = 'AO-2025-001' AND o.statut = 'ACCEPTEE';

INSERT INTO ressources (num_inventaire, type_ressource, marque, duree_garantie, fournisseur_id, offre_id)
SELECT 'INV-2025-003', 'IMPRIMANTE', 'HP', 24, f.id, o.id
FROM fournisseurs f
JOIN offres o ON o.fournisseur_id = f.id
JOIN appels_offre ao ON ao.id = o.appel_offre_id
WHERE f.nom_societe = 'TechMaroc SARL' AND ao.reference = 'AO-2025-001' AND o.statut = 'ACCEPTEE';

-- Quelques ressources plus anciennes
INSERT INTO ressources (num_inventaire, type_ressource, marque, duree_garantie, fournisseur_id)
SELECT 'INV-2023-045', 'ORDINATEUR', 'HP', 0, id FROM fournisseurs WHERE nom_societe = 'InfoSys Maroc';

INSERT INTO ressources (num_inventaire, type_ressource, marque, duree_garantie, fournisseur_id)
SELECT 'INV-2023-046', 'ORDINATEUR', 'Lenovo', 6, id FROM fournisseurs WHERE nom_societe = 'InfoSys Maroc';

INSERT INTO ressources (num_inventaire, type_ressource, marque, duree_garantie, fournisseur_id)
SELECT 'INV-2022-012', 'IMPRIMANTE', 'Canon', 0, id FROM fournisseurs WHERE nom_societe = 'Digit Solutions';

-- Sous-tables
INSERT INTO ordinateurs (ressource_id, cpu, ram, disque_dur, ecran)
SELECT id, 'Intel Core i7-12700', '16 GB DDR4', '512 GB SSD NVMe', '24 pouces Full HD'
FROM ressources WHERE num_inventaire = 'INV-2025-001';

INSERT INTO ordinateurs (ressource_id, cpu, ram, disque_dur, ecran)
SELECT id, 'Intel Core i7-12700', '16 GB DDR4', '512 GB SSD NVMe', '24 pouces Full HD'
FROM ressources WHERE num_inventaire = 'INV-2025-002';

INSERT INTO ordinateurs (ressource_id, cpu, ram, disque_dur, ecran)
SELECT id, 'Intel Core i5-8400', '8 GB DDR4', '256 GB SSD', '22 pouces HD'
FROM ressources WHERE num_inventaire = 'INV-2023-045';

INSERT INTO ordinateurs (ressource_id, cpu, ram, disque_dur, ecran)
SELECT id, 'Intel Core i5-10400', '16 GB DDR4', '512 GB HDD', '23 pouces Full HD'
FROM ressources WHERE num_inventaire = 'INV-2023-046';

INSERT INTO imprimantes (ressource_id, vitesse_impression, resolution)
SELECT id, 38, '1200 DPI' FROM ressources WHERE num_inventaire = 'INV-2025-003';

INSERT INTO imprimantes (ressource_id, vitesse_impression, resolution)
SELECT id, 20, '600 DPI' FROM ressources WHERE num_inventaire = 'INV-2022-012';

-- ============================================================
--  AFFECTATIONS
-- ============================================================
-- INV-2025-001 → Fatima Benali (Enseignant)
INSERT INTO affectations (ressource_id, type, personne_id, departement, actif)
SELECT r.id, 'PERSONNE', u.id, 'Informatique', TRUE
FROM ressources r, utilisateurs u
WHERE r.num_inventaire = 'INV-2025-001' AND u.email = 'enseignant@faculte.ma';

-- INV-2025-002 → Chef département Informatique
INSERT INTO affectations (ressource_id, type, personne_id, departement, actif)
SELECT r.id, 'PERSONNE', u.id, 'Informatique', TRUE
FROM ressources r, utilisateurs u
WHERE r.num_inventaire = 'INV-2025-002' AND u.email = 'chef@faculte.ma';

-- INV-2025-003 → Département Informatique (usage commun)
INSERT INTO affectations (ressource_id, type, departement, actif)
SELECT r.id, 'DEPARTEMENT', 'Informatique', TRUE
FROM ressources r
WHERE r.num_inventaire = 'INV-2025-003';

-- INV-2023-045 → Youssef Cherkaoui
INSERT INTO affectations (ressource_id, type, personne_id, departement, actif)
SELECT r.id, 'PERSONNE', u.id, 'Mathématiques', TRUE
FROM ressources r, utilisateurs u
WHERE r.num_inventaire = 'INV-2023-045' AND u.email = 'enseignant2@faculte.ma';

-- INV-2023-046 → non affecté (disponible)
-- INV-2022-012 → non affecté (en panne)

-- ============================================================
--  PANNES
-- ============================================================
-- Panne sur l'imprimante ancienne (non traitée)
INSERT INTO pannes (ressource_id, signale_par_id, description, date_apparition, frequence, ordre, traitee)
SELECT r.id, u.id,
    'L''imprimante ne démarre plus. Bourrage papier permanent depuis 3 jours. Témoin rouge allumé en continu.',
    '2025-03-10', 'PERMANENTE', 'MATERIEL', FALSE
FROM ressources r, utilisateurs u
WHERE r.num_inventaire = 'INV-2022-012' AND u.email = 'enseignant@faculte.ma';

-- Panne sur l'ordinateur INV-2023-045 avec constat rédigé
INSERT INTO pannes (ressource_id, signale_par_id, description, date_apparition, frequence, ordre, traitee, constats, technicien_id)
SELECT r.id, u.id,
    'L''ordinateur s''éteint aléatoirement après 30 minutes d''utilisation. Problème de surchauffe probable.',
    '2025-02-20', 'FREQUENTE', 'MATERIEL', FALSE,
    'Diagnostic effectué : ventilateur du processeur défaillant (rotation anormale). Pâte thermique desséchée. Température CPU atteint 95°C en charge. Remplacement du ventilateur nécessaire.',
    t.id
FROM ressources r, utilisateurs u, utilisateurs t
WHERE r.num_inventaire = 'INV-2023-045'
  AND u.email = 'enseignant2@faculte.ma'
  AND t.email = 'technicien@faculte.ma';

-- Panne logicielle (sur ordinateur seulement)
INSERT INTO pannes (ressource_id, signale_par_id, description, date_apparition, frequence, ordre, traitee, decision_responsable)
SELECT r.id, u.id,
    'Windows ne démarre plus. Écran bleu BSOD avec erreur CRITICAL_PROCESS_DIED.',
    '2025-01-15', 'PERMANENTE', 'LOGICIEL', TRUE,
    'REPARATION_INTERNE : Réinstallation complète du système d''exploitation effectuée par le technicien. Résolu le 18/01/2025.'
FROM ressources r, utilisateurs u
WHERE r.num_inventaire = 'INV-2025-001' AND u.email = 'enseignant@faculte.ma';

COMMIT;

-- ============================================================
--  VÉRIFICATION POST-INSERTION
-- ============================================================
DO $$
DECLARE
    v_utilisateurs  INT;
    v_fournisseurs  INT;
    v_ao            INT;
    v_ressources    INT;
    v_affectations  INT;
    v_pannes        INT;
BEGIN
    SELECT COUNT(*) INTO v_utilisateurs  FROM utilisateurs;
    SELECT COUNT(*) INTO v_fournisseurs  FROM fournisseurs;
    SELECT COUNT(*) INTO v_ao            FROM appels_offre;
    SELECT COUNT(*) INTO v_ressources    FROM ressources;
    SELECT COUNT(*) INTO v_affectations  FROM affectations;
    SELECT COUNT(*) INTO v_pannes        FROM pannes;

    RAISE NOTICE '✅ Données insérées :';
    RAISE NOTICE '   Utilisateurs : %', v_utilisateurs;
    RAISE NOTICE '   Fournisseurs : %', v_fournisseurs;
    RAISE NOTICE '   Appels d''offre : %', v_ao;
    RAISE NOTICE '   Ressources : %', v_ressources;
    RAISE NOTICE '   Affectations actives : %', v_affectations;
    RAISE NOTICE '   Pannes : %', v_pannes;
END $$;
