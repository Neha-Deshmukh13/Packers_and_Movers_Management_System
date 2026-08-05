package com.packersmovers.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class PackersMoversBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(PackersMoversBackendApplication.class, args);
        System.out.println("\n=======================================================");
        System.out.println(" Packers & Movers Backend Started Successfully! ");
        System.out.println(" Server running on: http://localhost:8080");
        System.out.println(" H2 Console available at: http://localhost:8080/h2-console");
        System.out.println("=======================================================\n");
    }

}
