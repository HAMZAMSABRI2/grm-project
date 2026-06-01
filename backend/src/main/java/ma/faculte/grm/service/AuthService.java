package ma.faculte.grm.service;

import lombok.RequiredArgsConstructor;
import ma.faculte.grm.dto.request.LoginRequest;
import ma.faculte.grm.dto.response.JwtResponse;
import ma.faculte.grm.security.JwtUtils;
import ma.faculte.grm.security.UserDetailsImpl;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final AuthenticationManager authManager;
    private final JwtUtils jwtUtils;

    public JwtResponse login(LoginRequest req) {
        Authentication auth = authManager.authenticate(
            new UsernamePasswordAuthenticationToken(req.getEmail(), req.getMotDePasse())
        );
        UserDetailsImpl ud = (UserDetailsImpl) auth.getPrincipal();
        String role = ud.getAuthorities().iterator().next().getAuthority().replace("ROLE_", "");
        String token = jwtUtils.generateToken(ud.getEmail(), role);
        // Get user details from repository via service
        return new JwtResponse(token, ud.getId(), ud.getEmail(), "", "", role);
    }
}
