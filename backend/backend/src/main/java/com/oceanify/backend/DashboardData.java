package com.oceanify.backend;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;

@Document(collection = "dashboard_data")
public class DashboardData {

    @Id
    private String id;
    private List<Object> items;

    public DashboardData() {}

    public DashboardData(String id, List<Object> items) {
        this.id = id;
        this.items = items;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public List<Object> getItems() { return items; }
    public void setItems(List<Object> items) { this.items = items; }
}