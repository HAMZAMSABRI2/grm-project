package ma.faculte.grm.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "imprimantes")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
@PrimaryKeyJoinColumn(name = "ressource_id")
public class Imprimante extends Ressource {
    private Integer vitesseImpression; // ppm
    private String resolution;        // dpi
}
