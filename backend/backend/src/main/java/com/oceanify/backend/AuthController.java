package com.oceanify.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @GetMapping("/")
    public String home() {
        return "Oceanify Backend Running";
    }

    @PostMapping("/signup")
    public Map<String, Object> signup(@RequestBody User user) {
        Map<String, Object> response = new HashMap<>();

        User existingUser = userRepository.findByEmail(user.getEmail());
        if (existingUser != null) {
            response.put("success", false);
            response.put("message", "Email already exists");
            return response;
        }

        if (user.getProfileImage() == null || user.getProfileImage().isEmpty()) {
            user.setProfileImage("https://i.pravatar.cc/150?u=" + user.getEmail());
        }

        user.setRole("student");
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        userRepository.save(user);

        response.put("success", true);
        response.put("message", "Account Created Successfully");
        return response;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> data) {
        String email = data.get("email");
        String password = data.get("password");

        Map<String, Object> response = new HashMap<>();

        if ("admin".equals(email) && "admin2".equals(password)) {
            response.put("success", true);
            response.put("message", "Admin Login Successful");
            response.put("name", "ADMIN");
            response.put("email", "admin@oceanify.com");
            response.put("profileImage", "https://cdn-icons-png.flaticon.com/512/3135/3135715.png");
            response.put("role", "admin");
            return response;
        }

        User user = userRepository.findByEmail(email);

        if (user != null) {
            boolean matches = passwordEncoder.matches(password, user.getPassword()) || user.getPassword().equals(password);
            if (matches) {
                if (user.getRole() == null) {
                    user.setRole("student");
                    userRepository.save(user);
                }

                response.put("success", true);
                response.put("message", "Login Successful");
                response.put("name", user.getName());
                response.put("email", user.getEmail());
                response.put("profileImage", user.getProfileImage());
                response.put("role", user.getRole());
                return response;
            }
        }

        response.put("success", false);
        response.put("message", "Invalid Credentials");
        return response;
    }

    @GetMapping("/search")
    public Object searchUsers(@RequestParam String query) {
        List<User> usersByName = userRepository.findByNameContainingIgnoreCase(query);
        List<User> usersByEmail = userRepository.findByEmailContainingIgnoreCase(query);

        Set<User> uniqueUsers = new LinkedHashSet<>(usersByName);
        uniqueUsers.addAll(usersByEmail);

        return new ArrayList<>(uniqueUsers);
    }
}