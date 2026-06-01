package ma.faculte.grm.entity;

import jakarta.persistence.*;
import lombok.*;
import ma.faculte.grm.enums.StatutAppelOffre;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "appels_offre")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AppelOffre {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String reference;

    @Column(nullable = false)
    private LocalDate dateDebut;

    @Column(nullable = false)
    private LocalDate dateFin;

    @Enumerated(EnumType.STRING)
    private StatutAppelOffre statut = StatutAppelOffre.OUVERT;

    @Column(length = 1000)
    private String description;

    @ManyToOne
    @JoinColumn(name = "responsable_id")
    private Responsable responsable;

    @OneToMany(mappedBy = "appelOffre", cascade = CascadeType.ALL)
    private List<BesoinRessource> besoins;

    @OneToMany(mappedBy = "appelOffre", cascade = CascadeType.ALL)
    private List<Offre> offres;

    @CreationTimestamp
    private LocalDateTime createdAt;
}
