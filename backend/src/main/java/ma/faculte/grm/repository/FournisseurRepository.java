package ma.faculte.grm.repository;

import ma.faculte.grm.entity.Fournisseur;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface FournisseurRepository extends JpaRepository<Fournisseur, Long> {
    Optional<Fournisseur> findByEmail(String email);
    boolean existsByEmail(String email);
    boolean existsByNomSociete(String nomSociete);
    List<Fournisseur> findByListeNoire(boolean listeNoire);
}
