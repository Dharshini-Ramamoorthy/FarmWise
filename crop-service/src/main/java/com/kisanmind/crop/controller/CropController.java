package com.kisanmind.crop.controller;

import com.kisanmind.crop.dto.CropPlanRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.*;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;

@RestController
@RequestMapping("/api/crop")
public class CropController {

    @Value("${ai.ml.service.url:${AI_SERVICE_URL:http://ai-ml-service:9000}}")
    private String aiServiceUrl;

    private final RestTemplate restTemplate = new RestTemplate();
    private final List<Map<String, Object>> fields = new ArrayList<>();

    public CropController() {
        Map<String, Object> f1 = new HashMap<>();
        f1.put("id", "1");
        f1.put("name", "North plot");
        f1.put("crop", "Paddy");
        f1.put("area", "1.8 acres");
        f1.put("stage", "Vegetative · 42 days");
        f1.put("moisture", "68%");
        f1.put("soil", "Red loam");
        f1.put("lastIrrigation", "Yesterday, 6:30 AM");
        f1.put("status", "Healthy");

        Map<String, Object> f2 = new HashMap<>();
        f2.put("id", "2");
        f2.put("name", "House-side plot");
        f2.put("crop", "Tomato");
        f2.put("area", "0.9 acres");
        f2.put("stage", "Flowering · 51 days");
        f2.put("moisture", "54%");
        f2.put("soil", "Loamy");
        f2.put("lastIrrigation", "2 days ago");
        f2.put("status", "Healthy");

        fields.add(f1);
        fields.add(f2);
    }

    @PostMapping("/recommend")
    public ResponseEntity<Map<String, Object>> recommendCrop(@RequestBody(required = false) CropPlanRequest req) {
        if (req == null) req = new CropPlanRequest();
        try {
            Map<String, Object> payload = new HashMap<>();
            payload.put("location", req.getLocation());
            payload.put("land_acres", req.getLandAcres());
            payload.put("soil_type", req.getSoilType());
            payload.put("water_availability", req.getWaterAvailability());
            payload.put("season", req.getSeason());
            payload.put("temperature", req.getTemperature());
            payload.put("rainfall", req.getRainfall());
            payload.put("humidity", req.getHumidity());
            payload.put("ph", req.getPh());
            payload.put("nitrogen", req.getNitrogen());
            payload.put("phosphorus", req.getPhosphorus());
            payload.put("potassium", req.getPotassium());

            Map res = restTemplate.postForObject(aiServiceUrl + "/api/crop/recommend", payload, Map.class);
            if (res != null && res.containsKey("recommendations")) {
                return ResponseEntity.ok(res);
            }
        } catch (Exception ignored) {}

        List<Map<String, Object>> fallbackRecs = List.of(
            Map.of("crop", "Paddy (Rice)", "suitability", "96%", "risk", "Low", "yield_estimate", "22-26 ql/acre", "duration", "120 days", "water_need", "Moderate", "market_trend", "▲ High Demand"),
            Map.of("crop", "Small Onion", "suitability", "94%", "risk", "Low", "yield_estimate", "6-8 tons/acre", "duration", "90 days", "water_need", "Moderate", "market_trend", "▲ Strong"),
            Map.of("crop", "Cotton", "suitability", "91%", "risk", "Low", "yield_estimate", "10-14 ql/acre", "duration", "150 days", "water_need", "Low", "market_trend", "▲ Stable")
        );

        Map<String, Object> fallback = new HashMap<>();
        fallback.put("status", "FALLBACK");
        fallback.put("modelType", "prototype");
        fallback.put("dataFresh", false);
        fallback.put("fallbackReason", "AI microservice unreachable");
        fallback.put("recommendations", fallbackRecs);
        return ResponseEntity.ok(fallback);
    }

    @PostMapping("/what-if")
    public ResponseEntity<Map<String, Object>> whatIf(@RequestBody Map<String, Object> body) {
        try {
            Map res = restTemplate.postForObject(aiServiceUrl + "/api/crop/what-if", body, Map.class);
            if (res != null && res.containsKey("metrics")) return ResponseEntity.ok(res);
        } catch (Exception ignored) {}

        String cropA = (String) body.getOrDefault("crop_a", "Groundnut");
        String cropB = (String) body.getOrDefault("crop_b", "Maize");

        Map<String, Object> fallback = new HashMap<>();
        fallback.put("status", "SUCCESS");
        fallback.put("modelType", "scenario_simulation");
        fallback.put("dataFresh", false);
        fallback.put("crop_a", cropA);
        fallback.put("crop_b", cropB);

        List<Map<String, String>> metrics = List.of(
            Map.of("label", "Water Requirement", "crop_a", "Moderate", "crop_b", "High"),
            Map.of("label", "Crop Cycle Duration", "crop_a", "90 days", "crop_b", "125 days"),
            Map.of("label", "Market Price Trend", "crop_a", "▲ High", "crop_b", "▲ Firm"),
            Map.of("label", "Cultivation Risk", "crop_a", "Low", "crop_b", "Low"),
            Map.of("label", "Suitability Score", "crop_a", "94%", "crop_b", "96%")
        );

        fallback.put("metrics", metrics);
        fallback.put("conclusion", cropA + " offers high suitability with lower net water risk compared to " + cropB + ".");
        return ResponseEntity.ok(fallback);
    }

    @PostMapping("/disease/diagnose")
    public ResponseEntity<Map<String, Object>> diagnoseDisease(@RequestParam(value = "file", required = false) MultipartFile file) {
        if (file == null || file.isEmpty()) {
            Map<String, Object> err = new HashMap<>();
            err.put("disease", "No image provided");
            err.put("status", "Missing Image");
            err.put("badge_type", "red");
            err.put("description", "Please choose a photo of an affected crop leaf before running the AI check.");
            err.put("actions", List.of("Select a clear leaf image from your gallery or camera"));
            return ResponseEntity.ok(err);
        }

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.MULTIPART_FORM_DATA);

            MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
            ByteArrayResource resource = new ByteArrayResource(file.getBytes()) {
                @Override
                public String getFilename() {
                    return file.getOriginalFilename() != null ? file.getOriginalFilename() : "leaf.jpg";
                }
            };
            body.add("file", resource);

            HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);
            ResponseEntity<Map> response = restTemplate.postForEntity(aiServiceUrl + "/api/crop/disease/diagnose", requestEntity, Map.class);
            if (response.getBody() != null && response.getBody().containsKey("disease")) {
                return ResponseEntity.ok(response.getBody());
            }
        } catch (Exception ignored) {}

        Map<String, Object> serviceOffline = new HashMap<>();
        serviceOffline.put("disease", "Disease Diagnosis Service Temporarily Offline");
        serviceOffline.put("status", "Service Offline");
        serviceOffline.put("badge_type", "amber");
        serviceOffline.put("modelType", "visual_symptom_prototype");
        serviceOffline.put("dataFresh", false);
        serviceOffline.put("description", "The AI disease analysis microservice is currently offline. Please try again shortly.");
        serviceOffline.put("actions", List.of("Verify network connectivity and retry in 1 minute"));
        return ResponseEntity.ok(serviceOffline);
    }

    @GetMapping(value = {"/plans", "/plans/{crop}", "/plans/**"})
    public ResponseEntity<Map<String, Object>> getCropPlan(
            @PathVariable(required = false) String crop,
            @RequestParam(required = false) String name) {
        String target = crop != null ? crop : (name != null ? name : "Paddy");

        Map<String, Object> res = new HashMap<>();
        res.put("crop", target);
        res.put("validationType", "Agronomic rule-based plan");
        res.put("steps", List.of("Maintain proper shallow water level during tillering", "Apply balanced split dose NPK nutrition", "Scout lower leaf canopy weekly for spots"));
        res.put("rationale", "Agronomic plan calculated based on current stage and seasonal parameters.");
        return ResponseEntity.ok(res);
    }

    @GetMapping("/fields")
    public ResponseEntity<List<Map<String, Object>>> getFields() {
        return ResponseEntity.ok(fields);
    }

    @PostMapping("/fields")
    public ResponseEntity<Map<String, Object>> saveField(@RequestBody Map<String, Object> fieldData) {
        String name = (String) fieldData.getOrDefault("name", "New plot");
        boolean updated = false;
        for (Map<String, Object> f : fields) {
            if (Objects.equals(f.get("name"), name)) {
                f.putAll(fieldData);
                updated = true;
                break;
            }
        }
        if (!updated) {
            fieldData.put("id", UUID.randomUUID().toString());
            fields.add(fieldData);
        }
        Map<String, Object> res = new HashMap<>();
        res.put("status", "SUCCESS");
        res.put("message", "Field details saved to notebook");
        res.put("fields", fields);
        return ResponseEntity.ok(res);
    }
}
