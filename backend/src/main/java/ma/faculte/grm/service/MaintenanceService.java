package ma.faculte.grm.service;

import lombok.RequiredArgsConstructor;
import ma.faculte.grm.dto.request.*;
import ma.faculte.grm.entity.*;
import ma.faculte.grm.enums.OrdrePanne;
import ma.faculte.grm.enums.TypeRessource;
import ma.faculte.grm.exception.*;
import ma.faculte.grm.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MaintenanceService {
    private final PanneRepository panneRepo;
    private final RessourceRepository ressourceRepo;
    private final UtilisateurRepository utilisateurRepo;

    @Transactional
    public Panne signalerPanne(PanneRequest req, Long userId) {
        Ressource r = ressourceRepo.findById(req.getRessourceId())
            .orElseThrow(() -> new ResourceNotFoundException("Ressource introuvable"));
        // Imprimante = ordre matériel uniquement
        if (r.getTypeRessource() == TypeRessource.IMPRIMANTE && req.getOrdre() == OrdrePanne.LOGICIEL)
            throw new BusinessException("Les pannes des imprimantes sont uniquement d'ordre matériel");
        Utilisateur u = utilisateurRepo.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("Utilisateur introuvable"));
        Panne p = Panne.builder()
            .ressource(r).signalePar(u).description(req.getDescription())
            .dateApparition(req.getDateApparition()).frequence(req.getFrequence())
            .ordre(req.getOrdre()).traitee(false).build();
        return panneRepo.save(p);
    }

    @Transactional
    public Panne redigerConstat(Long panneId, ConstatRequest req, Long technicienId) {
        Panne p = getById(panneId);
        Technicien t = (Technicien) utilisateurRepo.findById(technicienId)
            .orElseThrow(() -> new ResourceNotFoundException("Technicien introuvable"));
        p.setConstats(req.getConstats());
        if (req.getDateApparition() != null) p.setDateApparition(req.getDateApparition());
        if (req.getFrequence() != null) p.setFrequence(req.getFrequence());
        if (req.getOrdre() != null) p.setOrdre(req.getOrdre());
        p.setTechnicien(t);
        return panneRepo.save(p);
    }

    @Transactional
    public Panne deciderReparation(Long panneId, String decision) {
        Panne p = getById(panneId);
        p.setDecisionResponsable(decision);
        p.setTraitee(true);
        return panneRepo.save(p);
    }

    public List<Panne> getAllPannes() { return panneRepo.findAll(); }
    public List<Panne> getPannesNonTraitees() { return panneRepo.findByTraitee(false); }
    public List<Panne> getMesPannes(Long userId) { return panneRepo.findBySignaleParId(userId); }
    public List<Panne> getPannesParRessource(Long ressourceId) { return panneRepo.findByRessourceId(ressourceId); }
    public Panne getById(Long id) {
        return panneRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Panne introuvable"));
    }
}
