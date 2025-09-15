package com.programate.service;

import com.programate.model.User;
import com.programate.repository.UserRepository;
import com.programate.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @Autowired
    private AuthenticationManager authenticationManager;

    public User registerUser(String email, String password, String firstName, String lastName, String phone) {
        if (userRepository.existsByEmailAndIsActiveTrue(email)) {
            throw new RuntimeException("Email already exists!");
        }

        User user = new User();
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setFirstName(firstName);
        user.setLastName(lastName);
        user.setPhone(phone);
        user.setRoles(Arrays.asList("USER"));

        return userRepository.save(user);
    }

    public String authenticateUser(String email, String password) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, password)
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        return tokenProvider.generateToken(authentication);
    }

    public String authenticateWithGoogle(String googleId, String email, String firstName, String lastName) {
        Optional<User> existingUser = userRepository.findByGoogleIdAndIsActiveTrue(googleId);
        
        if (existingUser.isPresent()) {
            return tokenProvider.generateTokenFromUsername(existingUser.get().getEmail());
        }

        // Check if user exists with email but no Google ID
        Optional<User> userByEmail = userRepository.findByEmailAndIsActiveTrue(email);
        if (userByEmail.isPresent()) {
            User user = userByEmail.get();
            user.setGoogleId(googleId);
            userRepository.save(user);
            return tokenProvider.generateTokenFromUsername(user.getEmail());
        }

        // Create new user
        User newUser = new User();
        newUser.setEmail(email);
        newUser.setFirstName(firstName);
        newUser.setLastName(lastName);
        newUser.setGoogleId(googleId);
        newUser.setRoles(Arrays.asList("USER"));
        newUser.setIsEmailVerified(true);

        userRepository.save(newUser);
        return tokenProvider.generateTokenFromUsername(newUser.getEmail());
    }

    public User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        return userRepository.findByEmailAndIsActiveTrue(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public void updateFcmToken(String fcmToken) {
        User user = getCurrentUser();
        user.setFcmToken(fcmToken);
        userRepository.save(user);
    }
}
