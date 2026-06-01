package ma.faculte.grm.service;

import lombok.RequiredArgsConstructor;
import ma.faculte.grm.dto.request.*;
import ma.faculte.grm.entity.*;
import ma.faculte.grm.enums.*;
import ma.faculte.grm.exception.*;
import ma.faculte.grm.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.*;

@Service
@RequiredArgsConstructor
public class AppelOffreService {
    private final AppelOffreRepository aoRepo;
    private final BesoinRessourceRepository besoinRepo;
    private final OffreRepository offreRepo;
    private final UtilisateurRepository utilisateurRepo;
    private final FournisseurRepository fournisseurRepo;
    private final NotificationService notifService;

    @Transactional
    public AppelOffre creer(AppelOffreRequest req, Long responsableId) {
        Responsable resp = (Responsable) utilisateurRepo.findById(responsableId)
            .orElseThrow(() -> new ResourceNotFoundException("Responsable introuvable"));
        String ref = "AO-" + LocalDate.now().getYear() + "-" + String.format("%03d", aoRepo.count() + 1);
        AppelOffre ao = AppelOffre.builder()
            .reference(ref).dateDebut(req.getDateDebut()).dateFin(req.getDateFin())
            .description(req.getDescription()).statut(StatutAppelOffre.OUVERT).responsable(resp).build();
        return aoRepo.save(ao);
    }

    public List<AppelOffre> getAll() { return aoRepo.findByOrderByCreatedAtDesc(); }

    public List<AppelOffre> getOuverts() { return aoRepo.findByStatut(StatutAppelOffre.OUVERT); }

    public AppelOffre getById(Long id) {
        return aoRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Appel d'offre introuvable"));
    }

    @Transactional
    public Offre soumettreOffre(OffreRequest req, Long fournisseurId) {
        AppelOffre ao = getById(req.getAppelOffreId());
        if (ao.getStatut() != StatutAppelOffre.OUVERT)
            throw new BusinessException("Appel d'offre non ouvert");
        if (ao.getDateFin().isBefore(LocalDate.now()))
            throw new BusinessException("Appel d'offre expiré");
        Fournisseur f = fournisseurRepo.findById(fournisseurId)
            .orElseThrow(() -> new ResourceNotFoundException("Fournisseur introuvable"));
        if (f.isListeNoire())
            throw new BusinessException("Fournisseur en liste noire");
        if (offreRepo.existsByAppelOffreIdAndFournisseurId(ao.getId(), fournisseurId))
            throw new BusinessException("Vous avez déjà soumis une offre pour cet appel");
        Offre offre = Offre.builder()
            .appelOffre(ao).fournisseur(f).dateLivraison(req.getDateLivraison())
            .dureeGarantie(req.getDureeGarantie()).prixTotal(req.getPrixTotal())
            .statut(StatutOffre.EN_ATTENTE).build();
        if (req.getLignes() != null) {
            List<LigneOffre> lignes = req.getLignes().stream().map(l -> LigneOffre.builder()
                .offre(offre).typeRessource(TypeRessource.valueOf(l.getTypeRessource()))
                .marque(l.getMarque()).quantite(l.getQuantite())
                .prixUnitaire(l.getPrixUnitaire()).dureeGarantie(l.getDureeGarantie()).build()
            ).toList();
            offre.setLignes(lignes);
        }
        notifService.notifierResponsableNouvelleOffre(ao, f);
        return offreRepo.save(offre);
    }

    @Transactional
    public Offre selectionnerOffre(Long offreId, Long responsableId) {
        Offre offre = offreRepo.findById(offreId)
            .orElseThrow(() -> new ResourceNotFoundException("Offre introuvable"));
        AppelOffre ao = offre.getAppelOffre();
        // Rejeter les autres offres
        offreRepo.findByAppelOffreId(ao.getId()).forEach(o -> {
            if (!o.getId().equals(offreId)) {
                o.setStatut(StatutOffre.REJETEE);
                o.setMotifRejet("Une autre offre a été sélectionnée");
                offreRepo.save(o);
                notifService.notifierFournisseurRejet(o.getFournisseur(), ao);
            }
        });
        offre.setStatut(StatutOffre.ACCEPTEE);
        ao.setStatut(StatutAppelOffre.SELECTIONNE);
        aoRepo.save(ao);
        notifService.notifierFournisseurAcceptation(offre.getFournisseur(), ao);
        return offreRepo.save(offre);
    }

    @Transactional
    public Offre eliminerOffre(Long offreId, String motif) {
        Offre offre = offreRepo.findById(offreId)
            .orElseThrow(() -> new ResourceNotFoundException("Offre introuvable"));
        offre.setStatut(StatutOffre.ELIMINEE);
        offre.setMotifRejet(motif);
        notifService.notifierFournisseurElimination(offre.getFournisseur(), offre.getAppelOffre(), motif);
        return offreRepo.save(offre);
    }

    public List<Offre> getOffresParAO(Long aoId) { return offreRepo.findByAppelOffreId(aoId); }
}
