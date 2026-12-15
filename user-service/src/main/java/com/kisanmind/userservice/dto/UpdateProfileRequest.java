package com.kisanmind.userservice.dto;

public class UpdateProfileRequest {
    private String name;
    private String mobile;
    private Double acres;
    private String location;
    private String soilType;
    private String waterAvailability;
    private String language;
    private String password;

    public UpdateProfileRequest() {}

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }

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

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}
