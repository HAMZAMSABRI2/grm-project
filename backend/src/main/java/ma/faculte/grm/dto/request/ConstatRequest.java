package ma.faculte.grm.dto.request;
import jakarta.validation.constraints.*;
import lombok.*;
import ma.faculte.grm.enums.FrequencePanne;
import ma.faculte.grm.enums.OrdrePanne;
import java.time.LocalDate;
@Data public class ConstatRequest {
    @NotBlank private String constats;
    private LocalDate dateApparition;
    private FrequencePanne frequence;
    private OrdrePanne ordre;
}
