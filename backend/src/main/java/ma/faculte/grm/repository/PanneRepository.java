package ma.faculte.grm.repository;

import ma.faculte.grm.entity.Panne;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PanneRepository extends JpaRepository<Panne, Long> {
    List<Panne> findByRessourceId(Long ressourceId);
    List<Panne> findBySignaleParId(Long userId);
    List<Panne> findByTraitee(boolean traitee);
    List<Panne> findByTechnicienId(Long technicienId);
}
