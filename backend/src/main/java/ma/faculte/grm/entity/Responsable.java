package ma.faculte.grm.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "responsables")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
@PrimaryKeyJoinColumn(name = "utilisateur_id")
public class Responsable extends Utilisateur {
    private String bureau;
}
