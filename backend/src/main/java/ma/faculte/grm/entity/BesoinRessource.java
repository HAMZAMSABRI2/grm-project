package ma.faculte.grm.entity;

import jakarta.persistence.*;
import lombok.*;
import ma.faculte.grm.enums.StatutBesoins;
import ma.faculte.grm.enums.TypeRessource;

@Entity
@Table(name = "besoins_ressource")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class BesoinRessource {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TypeRessource typeRessource;

    private String marque;
    private String cpu;
    private String ram;
    private String disqueDur;
    private String ecran;
    private Integer vitesseImpression;
    private String resolution;
    private String justification;
    private int quantite = 1;

    @Enumerated(EnumType.STRING)
    private StatutBesoins statut = StatutBesoins.EN_ATTENTE;

    private String departement;

    @ManyToOne
    @JoinColumn(name = "demandeur_id")
    private Utilisateur demandeur;

    @ManyToOne
    @JoinColumn(name = "appel_offre_id")
    private AppelOffre appelOffre;
}
