package ma.faculte.grm.repository;

import ma.faculte.grm.entity.Ressource;
import ma.faculte.grm.enums.TypeRessource;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;

public interface RessourceRepository extends JpaRepository<Ressource, Long> {
    Optional<Ressource> findByNumInventaire(String numInventaire);
    boolean existsByNumInventaire(String numInventaire);
    List<Ressource> findByTypeRessource(TypeRessource type);
    List<Ressource> findByFournisseurId(Long fournisseurId);

    @Query("SELECT r FROM Ressource r WHERE r.id NOT IN (SELECT a.ressource.id FROM Affectation a WHERE a.actif = true)")
    List<Ressource> findNonAffectees();
}
