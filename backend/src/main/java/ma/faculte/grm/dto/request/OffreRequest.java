package ma.faculte.grm.dto.request;
import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;
import java.util.List;
@Data public class OffreRequest {
    @NotNull private Long appelOffreId;
    @NotNull private LocalDate dateLivraison;
    @Min(1) private int dureeGarantie;
    @NotNull private Double prixTotal;
    private List<LigneOffreRequest> lignes;
    @Data public static class LigneOffreRequest {
        private String typeRessource;
        private String marque;
        private int quantite;
        private Double prixUnitaire;
        private int dureeGarantie;
    }
}
