package ma.faculte.grm.dto.request;
import jakarta.validation.constraints.*;
import lombok.*;
import ma.faculte.grm.enums.FrequencePanne;
import ma.faculte.grm.enums.OrdrePanne;
import java.time.LocalDate;
@Data public class PanneRequest {
    @NotNull private Long ressourceId;
    @NotBlank private String description;
    private LocalDate dateApparition;
    private FrequencePanne frequence;
    private OrdrePanne ordre;
}
