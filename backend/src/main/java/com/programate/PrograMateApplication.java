package com.programate;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.mongodb.config.EnableMongoAuditing;

@SpringBootApplication
@EnableMongoAuditing
public class PrograMateApplication {

    public static void main(String[] args) {
        SpringApplication.run(PrograMateApplication.class, args);
    }
}
