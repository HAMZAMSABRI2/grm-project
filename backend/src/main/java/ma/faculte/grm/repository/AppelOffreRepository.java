package ma.faculte.grm.repository;

import ma.faculte.grm.entity.AppelOffre;
import ma.faculte.grm.enums.StatutAppelOffre;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface AppelOffreRepository extends JpaRepository<AppelOffre, Long> {
    List<AppelOffre> findByStatut(StatutAppelOffre statut);
    Optional<AppelOffre> findByReference(String reference);
    List<AppelOffre> findByOrderByCreatedAtDesc();
}
