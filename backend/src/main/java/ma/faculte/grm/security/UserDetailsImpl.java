package ma.faculte.grm.security;

import lombok.AllArgsConstructor;
import lombok.Getter;
import ma.faculte.grm.entity.Utilisateur;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import java.util.Collection;
import java.util.List;

@AllArgsConstructor
@Getter
public class UserDetailsImpl implements UserDetails {
    private Long id;
    private String email;
    private String password;
    private Collection<? extends GrantedAuthority> authorities;

    public static UserDetailsImpl build(Utilisateur u) {
        return new UserDetailsImpl(
            u.getId(), u.getEmail(), u.getMotDePasse(),
            List.of(new SimpleGrantedAuthority("ROLE_" + u.getRole().name()))
        );
    }

    @Override public String getUsername() { return email; }
    @Override public boolean isAccountNonExpired() { return true; }
    @Override public boolean isAccountNonLocked() { return true; }
    @Override public boolean isCredentialsNonExpired() { return true; }
    @Override public boolean isEnabled() { return true; }
}
