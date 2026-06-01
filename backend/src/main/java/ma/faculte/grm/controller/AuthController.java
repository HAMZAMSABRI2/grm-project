package ma.faculte.grm.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import ma.faculte.grm.dto.request.LoginRequest;
import ma.faculte.grm.dto.response.ApiResponse;
import ma.faculte.grm.dto.response.JwtResponse;
import ma.faculte.grm.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<JwtResponse>> login(@Valid @RequestBody LoginRequest req) {
        return ResponseEntity.ok(ApiResponse.ok(authService.login(req)));
    }
}
