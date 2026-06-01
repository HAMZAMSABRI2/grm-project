package ma.faculte.grm.service;

import lombok.RequiredArgsConstructor;
import ma.faculte.grm.dto.request.*;
import ma.faculte.grm.entity.*;
import ma.faculte.grm.enums.TypeAffectation;
import ma.faculte.grm.enums.TypeRessource;
import ma.faculte.grm.exception.*;
import ma.faculte.grm.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RessourceService {
    private final RessourceRepository ressourceRepo;
    private final AffectationRepository affectationRepo;
    private final FournisseurRepository fournisseurRepo;
    private final UtilisateurRepository utilisateurRepo;

    @Transactional
    public Ressource creer(RessourceRequest req) {
        if (ressourceRepo.existsByNumInventaire(req.getNumInventaire()))
            throw new BusinessException("Numéro d'inventaire déjà existant");
        Fournisseur f = req.getFournisseurId() != null ?
            fournisseurRepo.findById(req.getFournisseurId()).orElse(null) : null;
        Ressource ressource;
        if (req.getTypeRessource() == TypeRessource.ORDINATEUR) {
            Ordinateur o = new Ordinateur();
            o.setCpu(req.getCpu()); o.setRam(req.getRam());
            o.setDisqueDur(req.getDisqueDur()); o.setEcran(req.getEcran());
            ressource = o;
        } else {
            Imprimante i = new Imprimante();
            i.setVitesseImpression(req.getVitesseImpression());
            i.setResolution(req.getResolution());
            ressource = i;
        }
        ressource.setNumInventaire(req.getNumInventaire());
        ressource.setTypeRessource(req.getTypeRessource());
        ressource.setMarque(req.getMarque());
        ressource.setDureeGarantie(req.getDureeGarantie());
        ressource.setFournisseur(f);
        return ressourceRepo.save(ressource);
    }

    public List<Ressource> getAll() { return ressourceRepo.findAll(); }
    public List<Ressource> getNonAffectees() { return ressourceRepo.findNonAffectees(); }
    public Ressource getById(Long id) {
        return ressourceRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Ressource introuvable"));
    }

    @Transactional
    public Ressource update(Long id, RessourceRequest req) {
        Ressource r = getById(id);
        r.setMarque(req.getMarque());
        r.setDureeGarantie(req.getDureeGarantie());
        if (r instanceof Ordinateur o) {
            o.setCpu(req.getCpu()); o.setRam(req.getRam());
            o.setDisqueDur(req.getDisqueDur()); o.setEcran(req.getEcran());
        } else if (r instanceof Imprimante i) {
            i.setVitesseImpression(req.getVitesseImpression());
            i.setResolution(req.getResolution());
        }
        return ressourceRepo.save(r);
    }

    public void supprimer(Long id) { ressourceRepo.deleteById(id); }

    @Transactional
    public Affectation affecter(AffectationRequest req) {
        Ressource r = getById(req.getRessourceId());
        // Désactiver ancienne affectation
        affectationRepo.findByRessourceIdAndActif(r.getId(), true)
            .ifPresent(a -> { a.setActif(false); affectationRepo.save(a); });
        Affectation aff = Affectation.builder()
            .ressource(r).type(req.getType()).departement(req.getDepartement()).actif(true).build();
        if (req.getType() == TypeAffectation.PERSONNE && req.getPersonneId() != null) {
            Utilisateur u = utilisateurRepo.findById(req.getPersonneId())
                .orElseThrow(() -> new ResourceNotFoundException("Utilisateur introuvable"));
            aff.setPersonne(u);
        }
        return affectationRepo.save(aff);
    }

    public List<Affectation> getAffectations() { return affectationRepo.findAll(); }
    public List<Affectation> getAffectationsParPersonne(Long personneId) {
        return affectationRepo.findByPersonneId(personneId);
    }
    public List<Affectation> getAffectationsParDepartement(String dept) {
        return affectationRepo.findByDepartement(dept);
    }
    public void supprimerAffectation(Long id) {
        Affectation a = affectationRepo.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Affectation introuvable"));
        a.setActif(false);
        affectationRepo.save(a);
    }
}
