package ma.faculte.grm.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import ma.faculte.grm.dto.request.*;
import ma.faculte.grm.dto.response.ApiResponse;
import ma.faculte.grm.entity.*;
import ma.faculte.grm.security.UserDetailsImpl;
import ma.faculte.grm.service.AppelOffreService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/appels-offre")
@RequiredArgsConstructor
public class AppelOffreController {
    private final AppelOffreService aoService;

    @PostMapping
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<AppelOffre>> creer(
            @Valid @RequestBody AppelOffreRequest req,
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.ok("Appel d'offre créé", aoService.creer(req, user.getId())));
    }

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<List<AppelOffre>>> getAll() {
        return ResponseEntity.ok(ApiResponse.ok(aoService.getAll()));
    }

    @GetMapping("/ouverts")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<List<AppelOffre>>> getOuverts() {
        return ResponseEntity.ok(ApiResponse.ok(aoService.getOuverts()));
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<AppelOffre>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(aoService.getById(id)));
    }

    @GetMapping("/{id}/offres")
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<List<Offre>>> getOffres(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(aoService.getOffresParAO(id)));
    }

    @PostMapping("/offres")
    @PreAuthorize("hasRole('FOURNISSEUR')")
    public ResponseEntity<ApiResponse<Offre>> soumettreOffre(
            @Valid @RequestBody OffreRequest req,
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.ok("Offre soumise", aoService.soumettreOffre(req, user.getId())));
    }

    @PostMapping("/offres/{offreId}/selectionner")
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<Offre>> selectionner(
            @PathVariable Long offreId,
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.ok("Fournisseur sélectionné", aoService.selectionnerOffre(offreId, user.getId())));
    }

    @PostMapping("/offres/{offreId}/eliminer")
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<Offre>> eliminer(
            @PathVariable Long offreId,
            @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(ApiResponse.ok("Offre éliminée", aoService.eliminerOffre(offreId, body.get("motif"))));
    }
}
