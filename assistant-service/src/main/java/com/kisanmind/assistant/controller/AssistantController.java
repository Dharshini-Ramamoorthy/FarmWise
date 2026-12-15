package com.kisanmind.assistant.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@RestController
@RequestMapping("/api/assistant")
public class AssistantController {

    @Value("${ai.ml.service.url:${AI_SERVICE_URL:http://ai-service:9000}}")
    private String aiServiceUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    @PostMapping("/chat")
    public ResponseEntity<Map<String, Object>> chat(@RequestBody Map<String, Object> payload) {
        try {
            Map res = restTemplate.postForObject(aiServiceUrl + "/chat", payload, Map.class);
            if (res != null) return ResponseEntity.ok(res);
        } catch (Exception ignored) {}

        String msg = (String) payload.getOrDefault("message", "");
        String lang = (String) payload.getOrDefault("language", "English");

        Map<String, Object> fallback = new HashMap<>();
        fallback.put("language", lang);

        if ("Kannada".equalsIgnoreCase(lang)) {
            fallback.put("reply", "ನಮಸ್ಕಾರ! ನಿಮ್ಮ ಹೊಲದ ಮಣ್ಣು, ಇಂದಿನ ಹವಾಮಾನ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ದರವನ್ನು ಪರಿಶೀಲಿಸಿ ಸೂಕ್ತ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಿ.");
        } else if ("Hindi".equalsIgnoreCase(lang)) {
            fallback.put("reply", "नमस्ते! खेत की मिट्टी, मौसम और नजदीकी मंडी भाव के आधार पर किसानमाइंड आपको सही सलाह देता है।");
        } else if ("Tamil".equalsIgnoreCase(lang)) {
            fallback.put("reply", "வணக்கம்! உங்கள் பண்ணை மண், இன்றைய வானிலை மற்றும் சந்தை விலையை அறிந்து செயல்படுங்கள்.");
        } else if ("Telugu".equalsIgnoreCase(lang)) {
            fallback.put("reply", "నమస్కారం! మీ నేల రకం, ప్రస్తుత వాతావరణం మరియు మార్కెట్ ధరలను బట్టి కిసాన్‌మైండ్ సరైన సలహా ఇస్తుంది.");
        } else {
            fallback.put("reply", "Hello! KisanMind combines your soil data, live weather and APMC mandi trends to help you take confident field decisions.");
        }
        return ResponseEntity.ok(fallback);
    }

    @GetMapping("/alerts")
    public ResponseEntity<List<Map<String, Object>>> getAlerts() {
        List<Map<String, Object>> alerts = new ArrayList<>();
        alerts.add(Map.of(
                "id", "1",
                "kind", "amber",
                "title", "Rain may arrive tomorrow",
                "text", "Avoid irrigation on the north plot. Check root zone moisture before scheduling morning irrigation.",
                "time", "8:05 AM",
                "category", "Weather Risk Alert"
        ));
        alerts.add(Map.of(
                "id", "2",
                "kind", "green",
                "title", "Tomato price moved up",
                "text", "Regional APMC spot prices are firm with high buyer demand (Indicative Market Data).",
                "time", "7:42 AM",
                "category", "Market Opportunity"
        ));
        alerts.add(Map.of(
                "id", "3",
                "kind", "blue",
                "title", "Paddy check due",
                "text", "Your crop is at 42 days. Check lower leaves before the afternoon heat for leaf spot.",
                "time", "Yesterday",
                "category", "Field Task Alert"
        ));
        return ResponseEntity.ok(alerts);
    }

    @GetMapping("/languages")
    public ResponseEntity<List<Map<String, String>>> getLanguages() {
        List<Map<String, String>> langs = new ArrayList<>();
        langs.add(Map.of("code", "en", "name", "English", "native", "English"));
        langs.add(Map.of("code", "kn", "name", "Kannada", "native", "ಕನ್ನಡ"));
        langs.add(Map.of("code", "hi", "name", "Hindi", "native", "हिन्दी"));
        langs.add(Map.of("code", "ta", "name", "Tamil", "native", "தமிழ்"));
        langs.add(Map.of("code", "te", "name", "Telugu", "native", "తెలుగు"));
        return ResponseEntity.ok(langs);
    }
}
