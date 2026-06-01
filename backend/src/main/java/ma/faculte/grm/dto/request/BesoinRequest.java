package ma.faculte.grm.dto.request;
import jakarta.validation.constraints.*;
import lombok.*;
import ma.faculte.grm.enums.TypeRessource;
@Data public class BesoinRequest {
    @NotNull private TypeRessource typeRessource;
    private String marque;
    private String cpu;
    private String ram;
    private String disqueDur;
    private String ecran;
    private Integer vitesseImpression;
    private String resolution;
    private String justification;
    @Min(1) private int quantite = 1;
}
