package ma.faculte.grm.repository;

import ma.faculte.grm.entity.Affectation;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface AffectationRepository extends JpaRepository<Affectation, Long> {
    List<Affectation> findByPersonneId(Long personneId);
    List<Affectation> findByDepartement(String departement);
    List<Affectation> findByRessourceId(Long ressourceId);
    Optional<Affectation> findByRessourceIdAndActif(Long ressourceId, boolean actif);
}
