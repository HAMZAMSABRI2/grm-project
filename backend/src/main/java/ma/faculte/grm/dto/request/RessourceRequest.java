package ma.faculte.grm.dto.request;
import jakarta.validation.constraints.*;
import lombok.*;
import ma.faculte.grm.enums.TypeRessource;
@Data public class RessourceRequest {
    @NotBlank private String numInventaire;
    @NotNull private TypeRessource typeRessource;
    @NotBlank private String marque;
    private int dureeGarantie;
    private Long fournisseurId;
    private Long offreId;
    // Ordinateur
    private String cpu;
    private String ram;
    private String disqueDur;
    private String ecran;
    // Imprimante
    private Integer vitesseImpression;
    private String resolution;
}
