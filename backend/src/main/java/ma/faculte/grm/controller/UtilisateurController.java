package ma.faculte.grm.controller;

import lombok.RequiredArgsConstructor;
import ma.faculte.grm.dto.response.ApiResponse;
import ma.faculte.grm.entity.Utilisateur;
import ma.faculte.grm.repository.UtilisateurRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/utilisateurs")
@RequiredArgsConstructor
public class UtilisateurController {
    private final UtilisateurRepository utilisateurRepository;

    @GetMapping
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<List<Utilisateur>>> getAll() {
        return ResponseEntity.ok(ApiResponse.ok(utilisateurRepository.findAll()));
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<Utilisateur>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(
            utilisateurRepository.findById(id)
                .orElseThrow(() -> new ma.faculte.grm.exception.ResourceNotFoundException("Utilisateur introuvable"))
        ));
    }
}
