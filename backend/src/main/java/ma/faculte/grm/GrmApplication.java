package ma.faculte.grm;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class GrmApplication {
    public static void main(String[] args) {
        SpringApplication.run(GrmApplication.class, args);
    }
}
