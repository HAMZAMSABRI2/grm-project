-- ============================================================
--  GRM — Requêtes utiles (développement / débogage / rapports)
-- ============================================================

-- ============================================================
--  1. TABLEAU DE BORD
-- ============================================================

-- Stats globales
SELECT * FROM vue_tableau_de_bord;

-- Ressources avec leurs affectations actives
SELECT * FROM vue_ressources_affectees ORDER BY num_inventaire;

-- ============================================================
--  2. APPELS D'OFFRE
-- ============================================================

-- Tous les AO avec nombre d'offres reçues
SELECT
    ao.reference,
    ao.statut,
    ao.date_debut,
    ao.date_fin,
    COUNT(o.id) AS nb_offres,
    MIN(o.prix_total) AS prix_min,
    MAX(o.prix_total) AS prix_max
FROM appels_offre ao
LEFT JOIN offres o ON o.appel_offre_id = ao.id
GROUP BY ao.id, ao.reference, ao.statut, ao.date_debut, ao.date_fin
ORDER BY ao.created_at DESC;

-- Comparaison des offres pour un AO (aide au choix du moins-disant)
SELECT *
FROM vue_offres_comparaison
WHERE ao_reference = 'AO-2025-002'
  AND NOT liste_noire
ORDER BY rang_prix;

-- Besoins rattachés à un AO
SELECT
    b.type_ressource,
    b.marque,
    b.quantite,
    b.cpu, b.ram, b.disque_dur,
    b.vitesse_impression, b.resolution,
    b.departement,
    u.nom || ' ' || u.prenom AS demandeur,
    b.statut
FROM besoins_ressource b
JOIN utilisateurs u ON u.id = b.demandeur_id
WHERE b.appel_offre_id = (SELECT id FROM appels_offre WHERE reference = 'AO-2025-001');

-- ============================================================
--  3. RESSOURCES & AFFECTATIONS
-- ============================================================

-- Ressources non affectées
SELECT r.num_inventaire, r.type_ressource, r.marque, r.duree_garantie, f.nom_societe
FROM ressources r
LEFT JOIN fournisseurs f ON f.id = r.fournisseur_id
WHERE r.id NOT IN (
    SELECT ressource_id FROM affectations WHERE actif = TRUE
)
ORDER BY r.type_ressource, r.marque;

-- Ressources affectées à un département
SELECT
    r.num_inventaire,
    r.type_ressource,
    r.marque,
    a.type AS type_affectation,
    u.nom || ' ' || u.prenom AS personne,
    a.departement,
    a.date_affectation
FROM affectations a
JOIN ressources r ON r.id = a.ressource_id
LEFT JOIN utilisateurs u ON u.id = a.personne_id
WHERE a.actif = TRUE AND a.departement = 'Informatique'
ORDER BY a.date_affectation DESC;

-- Historique des affectations d'une ressource
SELECT
    r.num_inventaire,
    a.type,
    u.nom || ' ' || u.prenom AS personne,
    a.departement,
    a.actif,
    a.date_affectation
FROM affectations a
JOIN ressources r ON r.id = a.ressource_id
LEFT JOIN utilisateurs u ON u.id = a.personne_id
WHERE r.num_inventaire = 'INV-2025-001'
ORDER BY a.date_affectation DESC;

-- ============================================================
--  4. MAINTENANCE
-- ============================================================

-- Toutes les pannes non traitées avec détail ressource
SELECT
    p.id,
    r.num_inventaire,
    r.type_ressource,
    r.marque,
    p.description,
    p.date_apparition,
    p.frequence,
    p.ordre,
    u_sig.nom || ' ' || u_sig.prenom AS signale_par,
    u_tech.nom || ' ' || u_tech.prenom AS technicien,
    p.constats,
    p.created_at
FROM pannes p
JOIN ressources r ON r.id = p.ressource_id
LEFT JOIN utilisateurs u_sig  ON u_sig.id  = p.signale_par_id
LEFT JOIN utilisateurs u_tech ON u_tech.id = p.technicien_id
WHERE p.traitee = FALSE
ORDER BY p.created_at DESC;

-- Pannes d'un enseignant
SELECT
    r.num_inventaire, r.marque, r.type_ressource,
    p.description, p.frequence, p.ordre,
    p.traitee, p.decision_responsable,
    p.created_at
FROM pannes p
JOIN ressources r ON r.id = p.ressource_id
JOIN utilisateurs u ON u.id = p.signale_par_id
WHERE u.email = 'enseignant@faculte.ma'
ORDER BY p.created_at DESC;

-- Vérification règle métier : aucune panne logicielle sur imprimante
SELECT COUNT(*) AS violations_regles
FROM pannes p
JOIN ressources r ON r.id = p.ressource_id
WHERE r.type_ressource = 'IMPRIMANTE' AND p.ordre = 'LOGICIEL';
-- Doit toujours retourner 0

-- ============================================================
--  5. FOURNISSEURS
-- ============================================================

-- Fournisseurs actifs avec nombre d'offres
SELECT
    f.nom_societe,
    f.email,
    f.gerant,
    f.liste_noire,
    COUNT(o.id) AS nb_offres,
    COUNT(CASE WHEN o.statut = 'ACCEPTEE' THEN 1 END) AS offres_acceptees,
    SUM(CASE WHEN o.statut = 'ACCEPTEE' THEN o.prix_total ELSE 0 END) AS ca_total
FROM fournisseurs f
LEFT JOIN offres o ON o.fournisseur_id = f.id
GROUP BY f.id, f.nom_societe, f.email, f.gerant, f.liste_noire
ORDER BY ca_total DESC NULLS LAST;

-- Fournisseurs en liste noire
SELECT nom_societe, email, motif_liste_noire, created_at
FROM fournisseurs
WHERE liste_noire = TRUE;

-- ============================================================
--  6. REQUÊTES DE CONTRÔLE D'INTÉGRITÉ
-- ============================================================

-- Vérifier qu'il n'y a pas deux affectations actives pour la même ressource
SELECT ressource_id, COUNT(*) AS nb
FROM affectations
WHERE actif = TRUE
GROUP BY ressource_id
HAVING COUNT(*) > 1;
-- Doit retourner 0 lignes

-- Vérifier qu'il n'y a pas deux offres du même fournisseur pour le même AO
SELECT appel_offre_id, fournisseur_id, COUNT(*) AS nb
FROM offres
GROUP BY appel_offre_id, fournisseur_id
HAVING COUNT(*) > 1;
-- Doit retourner 0 lignes

-- Résumé des données par table
SELECT
    'utilisateurs'      AS table_name, COUNT(*) AS nb FROM utilisateurs UNION ALL
SELECT 'fournisseurs',  COUNT(*) FROM fournisseurs UNION ALL
SELECT 'appels_offre',  COUNT(*) FROM appels_offre UNION ALL
SELECT 'offres',        COUNT(*) FROM offres UNION ALL
SELECT 'lignes_offre',  COUNT(*) FROM lignes_offre UNION ALL
SELECT 'ressources',    COUNT(*) FROM ressources UNION ALL
SELECT 'ordinateurs',   COUNT(*) FROM ordinateurs UNION ALL
SELECT 'imprimantes',   COUNT(*) FROM imprimantes UNION ALL
SELECT 'affectations',  COUNT(*) FROM affectations UNION ALL
SELECT 'pannes',        COUNT(*) FROM pannes UNION ALL
SELECT 'besoins',       COUNT(*) FROM besoins_ressource
ORDER BY table_name;
