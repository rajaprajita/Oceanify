package com.oceanify.backend;

import org.springframework.data.mongodb.repository.MongoRepository;

public interface DashboardDataRepository extends MongoRepository<DashboardData, String> {
}