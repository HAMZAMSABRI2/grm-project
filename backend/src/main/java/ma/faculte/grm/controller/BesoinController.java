package ma.faculte.grm.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import ma.faculte.grm.dto.request.BesoinRequest;
import ma.faculte.grm.dto.response.ApiResponse;
import ma.faculte.grm.entity.BesoinRessource;
import ma.faculte.grm.security.UserDetailsImpl;
import ma.faculte.grm.service.BesoinService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/besoins")
@RequiredArgsConstructor
public class BesoinController {
    private final BesoinService besoinService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ENSEIGNANT','CHEF_DEPARTEMENT')")
    public ResponseEntity<ApiResponse<BesoinRessource>> soumettre(
            @Valid @RequestBody BesoinRequest req,
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.ok("Besoin soumis", besoinService.soumettre(req, user.getId())));
    }

    @GetMapping("/mes-besoins")
    @PreAuthorize("hasAnyRole('ENSEIGNANT','CHEF_DEPARTEMENT')")
    public ResponseEntity<ApiResponse<List<BesoinRessource>>> getMesBesoins(
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.ok(besoinService.getMesBesoins(user.getId())));
    }

    @GetMapping("/departement/{dept}")
    @PreAuthorize("hasAnyRole('CHEF_DEPARTEMENT','RESPONSABLE')")
    public ResponseEntity<ApiResponse<List<BesoinRessource>>> getParDepartement(@PathVariable String dept) {
        return ResponseEntity.ok(ApiResponse.ok(besoinService.getParDepartement(dept)));
    }

    @GetMapping("/en-attente")
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<List<BesoinRessource>>> getEnAttente() {
        return ResponseEntity.ok(ApiResponse.ok(besoinService.getEnAttente()));
    }

    @PostMapping("/{besoinId}/rattacher/{aoId}")
    @PreAuthorize("hasRole('RESPONSABLE')")
    public ResponseEntity<ApiResponse<BesoinRessource>> rattacher(
            @PathVariable Long besoinId, @PathVariable Long aoId) {
        return ResponseEntity.ok(ApiResponse.ok(besoinService.rattacherAO(besoinId, aoId)));
    }
}
