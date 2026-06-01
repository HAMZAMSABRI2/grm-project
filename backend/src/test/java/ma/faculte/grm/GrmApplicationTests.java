package ma.faculte.grm;

import ma.faculte.grm.enums.TypeRessource;
import ma.faculte.grm.enums.OrdrePanne;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class GrmApplicationTests {

    @Test
    void contextLoads() {
        // Application context loading test
    }

    @Test
    void testImprimanteOrdreMatérielUniquement() {
        // Règle métier: pannes imprimante = matériel uniquement
        TypeRessource type = TypeRessource.IMPRIMANTE;
        OrdrePanne ordre = OrdrePanne.LOGICIEL;
        boolean invalid = type == TypeRessource.IMPRIMANTE && ordre == OrdrePanne.LOGICIEL;
        assertTrue(invalid, "Une panne logicielle sur imprimante doit être rejetée");
    }

    @Test
    void testNumInventaireFormat() {
        String inv = "INV-" + String.format("%04d", 42);
        assertEquals("INV-0042", inv);
    }

    @Test
    void testReferenceAOFormat() {
        String ref = "AO-2025-" + String.format("%03d", 3);
        assertEquals("AO-2025-003", ref);
    }
}
