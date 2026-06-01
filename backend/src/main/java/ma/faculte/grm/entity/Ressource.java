package ma.faculte.grm.entity;

import jakarta.persistence.*;
import lombok.*;
import ma.faculte.grm.enums.TypeRessource;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "ressources")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
@Inheritance(strategy = InheritanceType.JOINED)
public class Ressource {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String numInventaire;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TypeRessource typeRessource;

    @Column(nullable = false)
    private String marque;

    private int dureeGarantie; // mois restants

    @ManyToOne
    @JoinColumn(name = "fournisseur_id")
    private Fournisseur fournisseur;

    @ManyToOne
    @JoinColumn(name = "offre_id")
    private Offre offre;

    @OneToMany(mappedBy = "ressource", cascade = CascadeType.ALL)
    private List<Affectation> affectations;

    @OneToMany(mappedBy = "ressource", cascade = CascadeType.ALL)
    private List<Panne> pannes;

    @CreationTimestamp
    private LocalDateTime createdAt;
}
