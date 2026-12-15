package com.kisanmind.crop.dto;

public class CropPlanRequest {
    private String location = "Karnataka";
    private Double landAcres = 2.0;
    private String soilType = "Loamy";
    private String waterAvailability = "Moderate";
    private String season = "Kharif";
    private Double temperature = 28.0;
    private Double rainfall = 650.0;
    private Double humidity = 65.0;
    private Double ph = 6.8;
    private Double nitrogen = 80.0;
    private Double phosphorus = 45.0;
    private Double potassium = 50.0;

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public Double getLandAcres() { return landAcres; }
    public void setLandAcres(Double landAcres) { this.landAcres = landAcres; }
    public String getSoilType() { return soilType; }
    public void setSoilType(String soilType) { this.soilType = soilType; }
    public String getWaterAvailability() { return waterAvailability; }
    public void setWaterAvailability(String waterAvailability) { this.waterAvailability = waterAvailability; }
    public String getSeason() { return season; }
    public void setSeason(String season) { this.season = season; }
    public Double getTemperature() { return temperature; }
    public void setTemperature(Double temperature) { this.temperature = temperature; }
    public Double getRainfall() { return rainfall; }
    public void setRainfall(Double rainfall) { this.rainfall = rainfall; }
    public Double getHumidity() { return humidity; }
    public void setHumidity(Double humidity) { this.humidity = humidity; }
    public Double getPh() { return ph; }
    public void setPh(Double ph) { this.ph = ph; }
    public Double getNitrogen() { return nitrogen; }
    public void setNitrogen(Double nitrogen) { this.nitrogen = nitrogen; }
    public Double getPhosphorus() { return phosphorus; }
    public void setPhosphorus(Double phosphorus) { this.phosphorus = phosphorus; }
    public Double getPotassium() { return potassium; }
    public void setPotassium(Double potassium) { this.potassium = potassium; }
}
