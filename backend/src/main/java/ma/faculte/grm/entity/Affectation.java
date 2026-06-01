package ma.faculte.grm.entity;

import jakarta.persistence.*;
import lombok.*;
import ma.faculte.grm.enums.TypeAffectation;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;

@Entity
@Table(name = "affectations")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Affectation {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "ressource_id", nullable = false)
    private Ressource ressource;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TypeAffectation type;

    @ManyToOne
    @JoinColumn(name = "personne_id")
    private Utilisateur personne;

    private String departement;

    private boolean actif = true;

    @CreationTimestamp
    private LocalDateTime dateAffectation;
}
