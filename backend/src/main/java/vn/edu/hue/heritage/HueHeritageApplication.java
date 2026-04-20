package vn.edu.hue.heritage;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Hue Heritage Wardrobe Management System - Entry Point.
 *
 * <p>Initializes the Spring Context and starts the embedded Tomcat server.
 */
@SpringBootApplication
public class HueHeritageApplication {

    public static void main(String[] args) {
        SpringApplication.run(HueHeritageApplication.class, args);
    }
}
