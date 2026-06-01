package ma.faculte.grm.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import ma.faculte.grm.dto.request.RegisterFournisseurRequest;
import ma.faculte.grm.dto.response.ApiResponse;
import ma.faculte.grm.entity.Fournisseur;
import ma.faculte.grm.service.FournisseurService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/fournisseurs")
@RequiredArgsConstructor
public class FournisseurController {
    private final FournisseurService fournisseurService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<Fournisseur>> register(@Valid @RequestBody RegisterFournisseurRequest req) {
        return ResponseEntity.ok(ApiResponse.ok("Compte fournisseur créé", fournisseurService.register(req)));
    }

    @GetMapping
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<List<Fournisseur>>> getAll() {
        return ResponseEntity.ok(ApiResponse.ok(fournisseurService.getAll()));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('RESPONSABLE', 'FOURNISSEUR')")
    public ResponseEntity<ApiResponse<Fournisseur>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(fournisseurService.getById(id)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<Fournisseur>> update(@PathVariable Long id,
            @Valid @RequestBody RegisterFournisseurRequest req) {
        return ResponseEntity.ok(ApiResponse.ok(fournisseurService.update(id, req)));
    }

    @PostMapping("/{id}/liste-noire")
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<Fournisseur>> ajouterListeNoire(
            @PathVariable Long id, @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(ApiResponse.ok(fournisseurService.ajouterListeNoire(id, body.get("motif"))));
    }

    @DeleteMapping("/{id}/liste-noire")
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<Fournisseur>> retirerListeNoire(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(fournisseurService.retirerListeNoire(id)));
    }
}
