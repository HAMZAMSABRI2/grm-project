package ma.faculte.grm.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import ma.faculte.grm.dto.request.*;
import ma.faculte.grm.dto.response.ApiResponse;
import ma.faculte.grm.entity.Panne;
import ma.faculte.grm.security.UserDetailsImpl;
import ma.faculte.grm.service.MaintenanceService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/maintenance")
@RequiredArgsConstructor
public class MaintenanceController {
    private final MaintenanceService maintenanceService;

    @PostMapping("/pannes")
    @PreAuthorize("hasAnyRole('ENSEIGNANT','CHEF_DEPARTEMENT')")
    public ResponseEntity<ApiResponse<Panne>> signaler(
            @Valid @RequestBody PanneRequest req,
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.ok("Panne signalée", maintenanceService.signalerPanne(req, user.getId())));
    }

    @GetMapping("/pannes")
    @PreAuthorize("hasAnyRole('RESPONSABLE','TECHNICIEN')")
    public ResponseEntity<ApiResponse<List<Panne>>> getAll() {
        return ResponseEntity.ok(ApiResponse.ok(maintenanceService.getAllPannes()));
    }

    @GetMapping("/pannes/non-traitees")
    @PreAuthorize("hasAnyRole('RESPONSABLE','TECHNICIEN')")
    public ResponseEntity<ApiResponse<List<Panne>>> getNonTraitees() {
        return ResponseEntity.ok(ApiResponse.ok(maintenanceService.getPannesNonTraitees()));
    }

    @GetMapping("/pannes/mes-pannes")
    @PreAuthorize("hasAnyRole('ENSEIGNANT','CHEF_DEPARTEMENT')")
    public ResponseEntity<ApiResponse<List<Panne>>> getMesPannes(
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.ok(maintenanceService.getMesPannes(user.getId())));
    }

    @GetMapping("/pannes/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<Panne>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(maintenanceService.getById(id)));
    }

    @PutMapping("/pannes/{id}/constat")
    @PreAuthorize("hasRole('TECHNICIEN')")
    public ResponseEntity<ApiResponse<Panne>> redigerConstat(
            @PathVariable Long id,
            @Valid @RequestBody ConstatRequest req,
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.ok("Constat rédigé", maintenanceService.redigerConstat(id, req, user.getId())));
    }

    @PutMapping("/pannes/{id}/decision")
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<Panne>> decider(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(ApiResponse.ok("Décision enregistrée",
            maintenanceService.deciderReparation(id, body.get("decision"))));
    }
}
