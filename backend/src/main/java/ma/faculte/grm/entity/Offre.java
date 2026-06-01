package ma.faculte.grm.entity;

import jakarta.persistence.*;
import lombok.*;
import ma.faculte.grm.enums.StatutOffre;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "offres")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Offre {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "appel_offre_id", nullable = false)
    private AppelOffre appelOffre;

    @ManyToOne
    @JoinColumn(name = "fournisseur_id", nullable = false)
    private Fournisseur fournisseur;

    @Column(nullable = false)
    private LocalDate dateLivraison;

    @Column(nullable = false)
    private int dureeGarantie; // mois

    private Double prixTotal;

    @Enumerated(EnumType.STRING)
    private StatutOffre statut = StatutOffre.EN_ATTENTE;

    @Column(length = 500)
    private String motifRejet;

    @OneToMany(mappedBy = "offre", cascade = CascadeType.ALL)
    private List<LigneOffre> lignes;

    @CreationTimestamp
    private LocalDateTime createdAt;
}
