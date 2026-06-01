package ma.faculte.grm.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "ordinateurs")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
@PrimaryKeyJoinColumn(name = "ressource_id")
public class Ordinateur extends Ressource {
    private String cpu;
    private String ram;
    private String disqueDur;
    private String ecran;
}
