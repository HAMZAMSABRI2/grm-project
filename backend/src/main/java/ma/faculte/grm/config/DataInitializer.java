package ma.faculte.grm.config;

import lombok.RequiredArgsConstructor;
import ma.faculte.grm.entity.*;
import ma.faculte.grm.enums.Role;
import ma.faculte.grm.enums.TypeRessource;
import ma.faculte.grm.repository.FournisseurRepository;
import ma.faculte.grm.repository.RessourceRepository;
import ma.faculte.grm.repository.UtilisateurRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    private final UtilisateurRepository utilisateurRepository;
    private final FournisseurRepository fournisseurRepository;
    private final RessourceRepository ressourceRepository;
    private final PasswordEncoder passwordEncoder;

    private static final String DEFAULT_PASSWORD = "password123";

    @Override
    public void run(String... args) {
        createOrUpdate("responsable@faculte.ma", () -> {
            Responsable r = new Responsable();
            r.setNom("Admin"); r.setPrenom("Responsable");
            r.setEmail("responsable@faculte.ma");
            r.setRole(Role.RESPONSABLE);
            r.setBureau("Bureau A1");
            return r;
        });
        createOrUpdate("chef@faculte.ma", () -> {
            ChefDepartement c = new ChefDepartement();
            c.setNom("Alami"); c.setPrenom("Mohammed");
            c.setEmail("chef@faculte.ma");
            c.setRole(Role.CHEF_DEPARTEMENT);
            c.setDepartement("Informatique");
            return c;
        });
        createOrUpdate("enseignant@faculte.ma", () -> {
            Enseignant e = new Enseignant();
            e.setNom("Benali"); e.setPrenom("Fatima");
            e.setEmail("enseignant@faculte.ma");
            e.setRole(Role.ENSEIGNANT);
            e.setDepartement("Informatique");
            return e;
        });
        createOrUpdate("technicien@faculte.ma", () -> {
            Technicien t = new Technicien();
            t.setNom("Idrissi"); t.setPrenom("Karim");
            t.setEmail("technicien@faculte.ma");
            t.setRole(Role.TECHNICIEN);
            return t;
        });
        initFournisseurs();
        initRessources();
        System.out.println("✅ Données initiales chargées (mot de passe: " + DEFAULT_PASSWORD + ")");
    }

    private void createOrUpdate(String email, java.util.function.Supplier<Utilisateur> factory) {
        Utilisateur u = utilisateurRepository.findByEmail(email).orElseGet(factory);
        u.setMotDePasse(passwordEncoder.encode(DEFAULT_PASSWORD));
        utilisateurRepository.save(u);
    }

    private void initFournisseurs() {
        if (fournisseurRepository.count() > 0) return;

        fournisseurRepository.save(buildFournisseur("TechMaroc SARL", "contact@techmaroc.ma",
                "Casablanca", "123 Bd Hassan II", "www.techmaroc.ma", "Karim Tazi", "0522-334455"));
        fournisseurRepository.save(buildFournisseur("InfoSolutions SA", "info@infosolutions.ma",
                "Rabat", "45 Av. Mohammed V", "www.infosolutions.ma", "Sara Bennani", "0537-221133"));
        fournisseurRepository.save(buildFournisseur("DigiTech Maroc", "ventes@digitech.ma",
                "Fès", "78 Rue Ibn Khaldoun", "www.digitech.ma", "Youssef Alami", "0535-667788"));
        fournisseurRepository.save(buildFournisseur("Bureau Plus", "contact@bureauplus.ma",
                "Marrakech", "12 Av. Mohammed VI", "www.bureauplus.ma", "Nadia Chraibi", "0524-112233"));
    }

    private Fournisseur buildFournisseur(String nom, String email, String lieu,
                                         String adresse, String site, String gerant, String tel) {
        Fournisseur f = new Fournisseur();
        f.setNomSociete(nom);
        f.setEmail(email);
        f.setMotDePasse(passwordEncoder.encode(DEFAULT_PASSWORD));
        f.setLieu(lieu);
        f.setAdresse(adresse);
        f.setSiteInternet(site);
        f.setGerant(gerant);
        f.setTelephone(tel);
        return f;
    }

    private void initRessources() {
        if (ressourceRepository.count() > 0) return;

        Fournisseur techmaroc  = fournisseurRepository.findByEmail("contact@techmaroc.ma").orElse(null);
        Fournisseur infoSol    = fournisseurRepository.findByEmail("info@infosolutions.ma").orElse(null);
        Fournisseur digitech   = fournisseurRepository.findByEmail("ventes@digitech.ma").orElse(null);
        Fournisseur bureauPlus = fournisseurRepository.findByEmail("contact@bureauplus.ma").orElse(null);

        // Ordinateurs
        ressourceRepository.save(buildOrdinateur("INV-PC-001", "Dell", 24, techmaroc,
                "Intel Core i7-12700", "16 Go DDR4", "512 Go SSD", "24 pouces FHD"));
        ressourceRepository.save(buildOrdinateur("INV-PC-002", "HP", 18, techmaroc,
                "Intel Core i5-11400", "8 Go DDR4", "256 Go SSD", "21.5 pouces FHD"));
        ressourceRepository.save(buildOrdinateur("INV-PC-003", "Lenovo", 12, infoSol,
                "AMD Ryzen 5 5600G", "16 Go DDR4", "1 To HDD + 128 Go SSD", "27 pouces QHD"));
        ressourceRepository.save(buildOrdinateur("INV-PC-004", "Asus", 36, infoSol,
                "Intel Core i9-12900K", "32 Go DDR5", "1 To NVMe SSD", "32 pouces 4K"));
        ressourceRepository.save(buildOrdinateur("INV-PC-005", "Acer", 6, digitech,
                "Intel Core i3-10100", "4 Go DDR4", "128 Go SSD", "19 pouces HD"));

        // Imprimantes
        ressourceRepository.save(buildImprimante("INV-IMP-001", "HP", 24, bureauPlus, 35, "1200 dpi"));
        ressourceRepository.save(buildImprimante("INV-IMP-002", "Canon", 18, bureauPlus, 25, "600 dpi"));
        ressourceRepository.save(buildImprimante("INV-IMP-003", "Epson", 12, digitech, 40, "2400 dpi"));
    }

    private Ordinateur buildOrdinateur(String inv, String marque, int garantie,
                                        Fournisseur f, String cpu, String ram, String disque, String ecran) {
        Ordinateur o = new Ordinateur();
        o.setNumInventaire(inv);
        o.setTypeRessource(TypeRessource.ORDINATEUR);
        o.setMarque(marque);
        o.setDureeGarantie(garantie);
        o.setFournisseur(f);
        o.setCpu(cpu);
        o.setRam(ram);
        o.setDisqueDur(disque);
        o.setEcran(ecran);
        return o;
    }

    private Imprimante buildImprimante(String inv, String marque, int garantie,
                                        Fournisseur f, int vitesse, String resolution) {
        Imprimante i = new Imprimante();
        i.setNumInventaire(inv);
        i.setTypeRessource(TypeRessource.IMPRIMANTE);
        i.setMarque(marque);
        i.setDureeGarantie(garantie);
        i.setFournisseur(f);
        i.setVitesseImpression(vitesse);
        i.setResolution(resolution);
        return i;
    }
}
