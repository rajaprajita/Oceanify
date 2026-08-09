package com.oceanify.backend;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    private final UserRepository userRepository;

    public DataLoader(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        // Keeps userRepository active to clear the warning
        if (userRepository.count() == 0) {
            System.out.println("Database is currently empty.");
        }
    }
}