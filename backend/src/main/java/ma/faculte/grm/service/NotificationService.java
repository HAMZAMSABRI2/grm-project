package ma.faculte.grm.service;

import lombok.extern.slf4j.Slf4j;
import ma.faculte.grm.entity.*;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class NotificationService {

    @Async
    public void notifierFournisseurAcceptation(Fournisseur f, AppelOffre ao) {
        log.info("NOTIFICATION: Offre acceptée pour {} - AO: {}", f.getNomSociete(), ao.getReference());
    }

    @Async
    public void notifierFournisseurRejet(Fournisseur f, AppelOffre ao) {
        log.info("NOTIFICATION: Offre rejetée pour {} - AO: {}", f.getNomSociete(), ao.getReference());
    }

    @Async
    public void notifierFournisseurElimination(Fournisseur f, AppelOffre ao, String motif) {
        log.info("NOTIFICATION: Fournisseur {} éliminé - AO: {} - Motif: {}", f.getNomSociete(), ao.getReference(), motif);
    }

    @Async
    public void notifierResponsableNouvelleOffre(AppelOffre ao, Fournisseur f) {
        log.info("NOTIFICATION: Nouvelle offre de {} pour AO: {}", f.getNomSociete(), ao.getReference());
    }
}