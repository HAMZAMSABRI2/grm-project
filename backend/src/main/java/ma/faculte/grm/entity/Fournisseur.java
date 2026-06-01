package ma.faculte.grm.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "fournisseurs")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Fournisseur {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String nomSociete;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String motDePasse;

    private String lieu;
    private String adresse;
    private String siteInternet;
    private String gerant;
    private String telephone;

    private boolean listeNoire = false;
    private String motifListeNoire;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "fournisseur", cascade = CascadeType.ALL)
    private List<Offre> offres;
}
