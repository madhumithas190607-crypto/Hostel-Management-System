package com.example.Hostel;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.example.Hostel.Modal.User;
import com.example.Hostel.Repository.UserRepository;

@SpringBootApplication
public class HostelApplication {

    public static void main(String[] args) {
        SpringApplication.run(HostelApplication.class, args);
    }

    @Bean
    CommandLineRunner createWarden(UserRepository userRepository,PasswordEncoder passwordEncoder) {
        return args -> {
            if (!userRepository.existsByUsername("warden")) {
                userRepository.save(
                    new User("warden", passwordEncoder.encode("Warden@123"),"WARDEN")
                );
            }
        };
    }
}