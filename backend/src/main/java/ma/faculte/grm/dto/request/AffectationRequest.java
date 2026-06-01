package ma.faculte.grm.dto.request;
import jakarta.validation.constraints.*;
import lombok.*;
import ma.faculte.grm.enums.TypeAffectation;
@Data public class AffectationRequest {
    @NotNull private Long ressourceId;
    @NotNull private TypeAffectation type;
    private Long personneId;
    private String departement;
}
