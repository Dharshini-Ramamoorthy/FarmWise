package com.kisanmind.userservice.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "users")
public class User {
    @Id
    private String id;
    private String name;
    private String mobile;
    private String password;
    private Double acres;
    private String location;
    private String soilType;
    private String waterAvailability;
    private String language;
    private Long createdAt;

    public User() {}

    public User(String id, String name, String mobile, String password, Double acres, String location, String soilType, String waterAvailability, String language, Long createdAt) {
        this.id = id;
        this.name = name;
        this.mobile = mobile;
        this.password = password;
        this.acres = acres;
        this.location = location;
        this.soilType = soilType;
        this.waterAvailability = waterAvailability;
        this.language = language;
        this.createdAt = createdAt;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public Double getAcres() { return acres; }
    public void setAcres(Double acres) { this.acres = acres; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getSoilType() { return soilType; }
    public void setSoilType(String soilType) { this.soilType = soilType; }

    public String getWaterAvailability() { return waterAvailability; }
    public void setWaterAvailability(String waterAvailability) { this.waterAvailability = waterAvailability; }

    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }

    public Long getCreatedAt() { return createdAt; }
    public void setCreatedAt(Long createdAt) { this.createdAt = createdAt; }
}
