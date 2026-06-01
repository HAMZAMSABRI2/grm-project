package ma.faculte.grm.service;

import lombok.RequiredArgsConstructor;
import ma.faculte.grm.dto.request.RegisterFournisseurRequest;
import ma.faculte.grm.entity.Fournisseur;
import ma.faculte.grm.exception.*;
import ma.faculte.grm.repository.FournisseurRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FournisseurService {
    private final FournisseurRepository fournisseurRepository;
    private final PasswordEncoder passwordEncoder;

    public Fournisseur register(RegisterFournisseurRequest req) {
        if (fournisseurRepository.existsByEmail(req.getEmail()))
            throw new BusinessException("Email déjà utilisé");
        if (fournisseurRepository.existsByNomSociete(req.getNomSociete()))
            throw new BusinessException("Nom de société déjà utilisé");
        Fournisseur f = Fournisseur.builder()
            .nomSociete(req.getNomSociete()).email(req.getEmail())
            .motDePasse(passwordEncoder.encode(req.getMotDePasse()))
            .lieu(req.getLieu()).adresse(req.getAdresse())
            .siteInternet(req.getSiteInternet()).gerant(req.getGerant())
            .telephone(req.getTelephone()).build();
        return fournisseurRepository.save(f);
    }

    public List<Fournisseur> getAll() { return fournisseurRepository.findAll(); }

    public Fournisseur getById(Long id) {
        return fournisseurRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Fournisseur introuvable"));
    }

    public Fournisseur ajouterListeNoire(Long id, String motif) {
        Fournisseur f = getById(id);
        f.setListeNoire(true);
        f.setMotifListeNoire(motif);
        return fournisseurRepository.save(f);
    }

    public Fournisseur retirerListeNoire(Long id) {
        Fournisseur f = getById(id);
        f.setListeNoire(false);
        f.setMotifListeNoire(null);
        return fournisseurRepository.save(f);
    }

    public Fournisseur update(Long id, RegisterFournisseurRequest req) {
        Fournisseur f = getById(id);
        f.setLieu(req.getLieu()); f.setAdresse(req.getAdresse());
        f.setSiteInternet(req.getSiteInternet()); f.setGerant(req.getGerant());
        f.setTelephone(req.getTelephone());
        return fournisseurRepository.save(f);
    }
}
