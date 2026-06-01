package ma.faculte.grm.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import ma.faculte.grm.dto.request.*;
import ma.faculte.grm.dto.response.ApiResponse;
import ma.faculte.grm.entity.*;
import ma.faculte.grm.security.UserDetailsImpl;
import ma.faculte.grm.service.RessourceService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/ressources")
@RequiredArgsConstructor
public class RessourceController {
    private final RessourceService ressourceService;

    @PostMapping
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<Ressource>> creer(@Valid @RequestBody RessourceRequest req) {
        return ResponseEntity.ok(ApiResponse.ok("Ressource créée", ressourceService.creer(req)));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('RESPONSABLE','CHEF_DEPARTEMENT')")
    public ResponseEntity<ApiResponse<List<Ressource>>> getAll() {
        return ResponseEntity.ok(ApiResponse.ok(ressourceService.getAll()));
    }

    @GetMapping("/non-affectees")
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<List<Ressource>>> getNonAffectees() {
        return ResponseEntity.ok(ApiResponse.ok(ressourceService.getNonAffectees()));
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<Ressource>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(ressourceService.getById(id)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<Ressource>> update(
            @PathVariable Long id, @Valid @RequestBody RessourceRequest req) {
        return ResponseEntity.ok(ApiResponse.ok("Ressource modifiée", ressourceService.update(id, req)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<Void>> supprimer(@PathVariable Long id) {
        ressourceService.supprimer(id);
        return ResponseEntity.ok(ApiResponse.ok("Ressource supprimée", null));
    }

    /* ---- Affectations ---- */
    @PostMapping("/affectations")
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<Affectation>> affecter(@Valid @RequestBody AffectationRequest req) {
        return ResponseEntity.ok(ApiResponse.ok("Ressource affectée", ressourceService.affecter(req)));
    }

    @GetMapping("/affectations")
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<List<Affectation>>> getAffectations() {
        return ResponseEntity.ok(ApiResponse.ok(ressourceService.getAffectations()));
    }

    @GetMapping("/affectations/mes-ressources")
    @PreAuthorize("hasRole('ENSEIGNANT')")
    public ResponseEntity<ApiResponse<List<Affectation>>> getMesRessources(
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.ok(ressourceService.getAffectationsParPersonne(user.getId())));
    }

    @GetMapping("/affectations/departement/{dept}")
    @PreAuthorize("hasAnyRole('CHEF_DEPARTEMENT','RESPONSABLE')")
    public ResponseEntity<ApiResponse<List<Affectation>>> getAffectationsDept(@PathVariable String dept) {
        return ResponseEntity.ok(ApiResponse.ok(ressourceService.getAffectationsParDepartement(dept)));
    }

    @DeleteMapping("/affectations/{id}")
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<Void>> supprimerAffectation(@PathVariable Long id) {
        ressourceService.supprimerAffectation(id);
        return ResponseEntity.ok(ApiResponse.ok("Affectation supprimée", null));
    }
}
