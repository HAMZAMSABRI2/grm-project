package ma.faculte.grm.entity;

import jakarta.persistence.*;
import lombok.*;
import ma.faculte.grm.enums.FrequencePanne;
import ma.faculte.grm.enums.OrdrePanne;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "pannes")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Panne {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "ressource_id", nullable = false)
    private Ressource ressource;

    @ManyToOne
    @JoinColumn(name = "signale_par_id")
    private Utilisateur signalePar;

    @Column(length = 1000)
    private String description;

    private LocalDate dateApparition;

    @Enumerated(EnumType.STRING)
    private FrequencePanne frequence;

    @Enumerated(EnumType.STRING)
    private OrdrePanne ordre;

    private boolean traitee = false;

    @Column(length = 1000)
    private String constats;

    @ManyToOne
    @JoinColumn(name = "technicien_id")
    private Technicien technicien;

    private String decisionResponsable;

    @CreationTimestamp
    private LocalDateTime createdAt;
}
