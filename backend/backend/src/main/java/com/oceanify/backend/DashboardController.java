package com.oceanify.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.ArrayList;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class DashboardController {

    @Autowired
    private DashboardDataRepository repository;

    @PutMapping("/notices")
    public void updateNotices(@RequestBody Map<String, List<Object>> payload) {
        DashboardData data = new DashboardData("notices", payload.get("notices"));
        repository.save(data);
    }

    @PutMapping("/faqs")
    public void updateFaqs(@RequestBody Map<String, List<Object>> payload) {
        DashboardData data = new DashboardData("faqs", payload.get("faqs"));
        repository.save(data);
    }

    @PutMapping("/results")
    public void updateResults(@RequestBody Map<String, List<Object>> payload) {
        DashboardData data = new DashboardData("results", payload.get("results"));
        repository.save(data);
    }

    @PutMapping("/attendance")
    public void updateAttendance(@RequestBody Map<String, List<Object>> payload) {
        DashboardData data = new DashboardData("attendance", payload.get("attendance"));
        repository.save(data);
    }

    @GetMapping("/notices")
    public List<Object> getNotices() {
        return repository.findById("notices")
                .map(DashboardData::getItems)
                .orElse(new ArrayList<>());
    }

    @GetMapping("/faqs")
    public List<Object> getFaqs() {
        return repository.findById("faqs")
                .map(DashboardData::getItems)
                .orElse(new ArrayList<>());
    }

    @GetMapping("/results")
    public List<Object> getResults() {
        return repository.findById("results")
                .map(DashboardData::getItems)
                .orElse(new ArrayList<>());
    }

    @GetMapping("/attendance")
    public List<Object> getAttendance() {
        return repository.findById("attendance")
                .map(DashboardData::getItems)
                .orElse(new ArrayList<>());
    }
}