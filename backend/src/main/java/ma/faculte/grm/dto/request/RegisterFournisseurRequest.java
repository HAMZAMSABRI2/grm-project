package ma.faculte.grm.dto.request;
import jakarta.validation.constraints.*;
import lombok.*;
@Data public class RegisterFournisseurRequest {
    @NotBlank private String nomSociete;
    @NotBlank @Email private String email;
    @NotBlank @Size(min=6) private String motDePasse;
    private String lieu;
    private String adresse;
    private String siteInternet;
    private String gerant;
    private String telephone;
}
