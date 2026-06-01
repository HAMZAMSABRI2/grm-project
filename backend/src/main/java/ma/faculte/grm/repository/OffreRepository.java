package ma.faculte.grm.repository;

import ma.faculte.grm.entity.Offre;
import ma.faculte.grm.enums.StatutOffre;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OffreRepository extends JpaRepository<Offre, Long> {
    List<Offre> findByAppelOffreId(Long appelOffreId);
    List<Offre> findByFournisseurId(Long fournisseurId);
    List<Offre> findByStatut(StatutOffre statut);
    boolean existsByAppelOffreIdAndFournisseurId(Long appelOffreId, Long fournisseurId);
}
