package com.kisanmind.userservice.dto;

import jakarta.validation.constraints.NotBlank;

public class RegisterRequest {
    @NotBlank
    private String name;
    @NotBlank
    private String mobile;
    @NotBlank
    private String password;
    private Double acres;
    private String location;
    private String soilType;
    private String waterAvailability;
    private String language;

    public RegisterRequest() {}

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
}
