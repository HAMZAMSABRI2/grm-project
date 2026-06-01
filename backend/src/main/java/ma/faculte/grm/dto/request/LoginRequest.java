package ma.faculte.grm.dto.request;
import jakarta.validation.constraints.*;
import lombok.*;
@Data public class LoginRequest {
    @NotBlank @Email private String email;
    @NotBlank private String motDePasse;
}
