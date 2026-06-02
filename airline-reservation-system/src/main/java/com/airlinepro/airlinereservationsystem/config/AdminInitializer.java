package com.airlinepro.airlinereservationsystem.config;

import com.airlinepro.airlinereservationsystem.entity.Role;
import com.airlinepro.airlinereservationsystem.entity.User;
import com.airlinepro.airlinereservationsystem.repository.UserRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminInitializer {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostConstruct
    public void createAdminAccount(){

        if(!userRepository.existsByEmail("admin@airline.com")){

            User admin = User.builder()
                    .fullName("Admin")
                    .email("admin@airline.com")
                    .password(passwordEncoder.encode("admin123"))
                    .phoneNumber("9999999999")
                    .role(Role.ADMIN)
                    .build();

            userRepository.save(admin);

            System.out.println("ADMIN ACCOUNT CREATED");
        }
    }
}
