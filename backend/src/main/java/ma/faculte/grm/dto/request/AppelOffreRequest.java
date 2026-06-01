package ma.faculte.grm.dto.request;
import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;
@Data public class AppelOffreRequest {
    @NotNull private LocalDate dateDebut;
    @NotNull private LocalDate dateFin;
    private String description;
}
