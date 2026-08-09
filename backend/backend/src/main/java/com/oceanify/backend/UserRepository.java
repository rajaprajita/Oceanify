package com.oceanify.backend;

import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface UserRepository
extends MongoRepository<User,String> {

    // FIND USER BY EMAIL

    User findByEmail(String email);


    // SEARCH USERS BY NAME

    List<User>
    findByNameContainingIgnoreCase(
            String name
    );


    // SEARCH USERS BY EMAIL

    List<User>
    findByEmailContainingIgnoreCase(
            String email
    );
}