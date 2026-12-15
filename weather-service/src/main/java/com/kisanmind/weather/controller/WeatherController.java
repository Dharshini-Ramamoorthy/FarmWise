package com.kisanmind.weather.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@RestController
@RequestMapping("/api/weather")
public class WeatherController {

    private final RestTemplate restTemplate = new RestTemplate();

    private static final Map<String, double[]> LOCAL_COORDS = Map.ofEntries(
        Map.entry("perambalur", new double[]{11.23, 78.88}),
        Map.entry("madurai", new double[]{9.92, 78.12}),
        Map.entry("theni", new double[]{10.01, 77.47}),
        Map.entry("dindigul", new double[]{10.37, 77.98}),
        Map.entry("trichy", new double[]{10.79, 78.70}),
        Map.entry("salem", new double[]{11.66, 78.14}),
        Map.entry("mandya", new double[]{12.52, 76.90}),
        Map.entry("mysuru", new double[]{12.30, 76.65}),
        Map.entry("kolar", new double[]{13.13, 78.13}),
        Map.entry("belagavi", new double[]{15.87, 74.50}),
        Map.entry("bengaluru", new double[]{12.97, 77.59}),
        Map.entry("bangalore", new double[]{12.97, 77.59}),
        Map.entry("chennai", new double[]{13.08, 80.27}),
        Map.entry("hyderabad", new double[]{17.38, 78.48}),
        Map.entry("mumbai", new double[]{19.07, 72.87}),
        Map.entry("delhi", new double[]{28.61, 77.20})
    );

    @GetMapping("/current")
    public ResponseEntity<Map<String, Object>> getCurrentWeather(
            @RequestParam(required = false) String location,
            @RequestParam(required = false) Double lat,
            @RequestParam(required = false) Double lon) {

        double targetLat = 0.0;
        double targetLon = 0.0;
        boolean resolved = false;

        if (lat != null && lon != null) {
            targetLat = lat;
            targetLon = lon;
            resolved = true;
        } else if (location != null && !location.isBlank()) {
            String locLow = location.toLowerCase().strip();
            for (Map.Entry<String, double[]> e : LOCAL_COORDS.entrySet()) {
                if (locLow.contains(e.getKey())) {
                    targetLat = e.getValue()[0];
                    targetLon = e.getValue()[1];
                    resolved = true;
                    break;
                }
            }
        }

        if (!resolved) {
            Map<String, Object> err = new HashMap<>();
            err.put("status", "PROFILE_INCOMPLETE");
            err.put("locationResolved", false);
            err.put("message", "Location is required or unsupported. Please set farm location in profile.");
            err.put("source", "FALLBACK");
            err.put("dataFresh", false);
            return ResponseEntity.ok(err);
        }

        try {
            String wUrl = String.format("https://api.open-meteo.com/v1/forecast?latitude=%.2f&longitude=%.2f&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=precipitation_probability_max&timezone=auto", targetLat, targetLon);
            Map res = restTemplate.getForObject(wUrl, Map.class);
            if (res != null && res.containsKey("current")) {
                Map current = (Map) res.get("current");
                Number tempNum = (Number) current.get("temperature_2m");
                Number windNum = (Number) current.get("wind_speed_10m");
                Number humNum = (Number) current.get("relative_humidity_2m");

                Map<String, Object> out = new HashMap<>();
                out.put("location", location);
                out.put("locationResolved", true);
                out.put("latitude", targetLat);
                out.put("longitude", targetLon);
                out.put("temperature", Math.round(tempNum.doubleValue()) + "°C");
                out.put("feels_like", Math.round(tempNum.doubleValue() + 2) + "°C");
                out.put("humidity", Math.round(humNum.doubleValue()) + "%");
                out.put("wind", Math.round(windNum.doubleValue()) + " km/h");
                out.put("condition", "Clear / Sunny");
                out.put("icon", "☀️");
                out.put("soil_moisture", "Not available — no live sensor data");
                out.put("source", "Open-Meteo Live Weather API");
                out.put("dataFresh", true);
                return ResponseEntity.ok(out);
            }
        } catch (Exception ignored) {}

        Map<String, Object> fallback = new HashMap<>();
        fallback.put("location", location);
        fallback.put("locationResolved", true);
        fallback.put("temperature", "30°C");
        fallback.put("feels_like", "32°C");
        fallback.put("humidity", "60%");
        fallback.put("wind", "12 km/h");
        fallback.put("condition", "Clear / Sunny");
        fallback.put("icon", "☀️");
        fallback.put("source", "FALLBACK");
        fallback.put("dataFresh", false);
        return ResponseEntity.ok(fallback);
    }
}
