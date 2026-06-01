package ma.faculte.grm.repository;

import ma.faculte.grm.entity.BesoinRessource;
import ma.faculte.grm.enums.StatutBesoins;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BesoinRessourceRepository extends JpaRepository<BesoinRessource, Long> {
    List<BesoinRessource> findByDemandeurId(Long demandeurId);
    List<BesoinRessource> findByDepartement(String departement);
    List<BesoinRessource> findByStatut(StatutBesoins statut);
    List<BesoinRessource> findByAppelOffreId(Long appelOffreId);
}
