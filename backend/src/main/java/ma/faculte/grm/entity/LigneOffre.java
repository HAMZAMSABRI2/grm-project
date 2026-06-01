package ma.faculte.grm.entity;

import jakarta.persistence.*;
import lombok.*;
import ma.faculte.grm.enums.TypeRessource;

@Entity
@Table(name = "lignes_offre")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class LigneOffre {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "offre_id", nullable = false)
    private Offre offre;

    @Enumerated(EnumType.STRING)
    private TypeRessource typeRessource;

    private String marque;
    private int quantite;
    private Double prixUnitaire;
    private int dureeGarantie;
}
