package ma.faculte.grm.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "chefs_departement")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
@PrimaryKeyJoinColumn(name = "utilisateur_id")
public class ChefDepartement extends Utilisateur {
    @Column(nullable = false)
    private String departement;
}
