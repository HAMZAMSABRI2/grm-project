package ma.faculte.grm.service;

import lombok.RequiredArgsConstructor;
import ma.faculte.grm.dto.request.BesoinRequest;
import ma.faculte.grm.entity.*;
import ma.faculte.grm.enums.StatutBesoins;
import ma.faculte.grm.exception.*;
import ma.faculte.grm.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BesoinService {
    private final BesoinRessourceRepository besoinRepo;
    private final UtilisateurRepository utilisateurRepo;
    private final AppelOffreRepository aoRepo;
    private final NotificationService notifService;

    @Transactional
    public BesoinRessource soumettre(BesoinRequest req, Long userId) {
        Utilisateur u = utilisateurRepo.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("Utilisateur introuvable"));
        BesoinRessource b = BesoinRessource.builder()
            .typeRessource(req.getTypeRessource()).marque(req.getMarque())
            .cpu(req.getCpu()).ram(req.getRam()).disqueDur(req.getDisqueDur())
            .ecran(req.getEcran()).vitesseImpression(req.getVitesseImpression())
            .resolution(req.getResolution()).justification(req.getJustification())
            .quantite(req.getQuantite()).demandeur(u).statut(StatutBesoins.EN_ATTENTE).build();
        if (u instanceof Enseignant e) b.setDepartement(e.getDepartement());
        else if (u instanceof ChefDepartement c) b.setDepartement(c.getDepartement());
        return besoinRepo.save(b);
    }

    public List<BesoinRessource> getMesBesoins(Long userId) { return besoinRepo.findByDemandeurId(userId); }
    public List<BesoinRessource> getParDepartement(String dept) { return besoinRepo.findByDepartement(dept); }
    public List<BesoinRessource> getEnAttente() { return besoinRepo.findByStatut(StatutBesoins.EN_ATTENTE); }
    public List<BesoinRessource> getParAO(Long aoId) { return besoinRepo.findByAppelOffreId(aoId); }

    @Transactional
    public BesoinRessource rattacherAO(Long besoinId, Long aoId) {
        BesoinRessource b = besoinRepo.findById(besoinId)
            .orElseThrow(() -> new ResourceNotFoundException("Besoin introuvable"));
        AppelOffre ao = aoRepo.findById(aoId)
            .orElseThrow(() -> new ResourceNotFoundException("Appel d'offre introuvable"));
        b.setAppelOffre(ao);
        b.setStatut(StatutBesoins.ENVOYE);
        return besoinRepo.save(b);
    }
}
