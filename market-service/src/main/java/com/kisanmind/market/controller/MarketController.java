package com.kisanmind.market.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/market")
public class MarketController {

    @GetMapping("/prices")
    public ResponseEntity<?> getMarketPrices(@RequestParam(required = false) String location) {
        if (location == null || location.isBlank()) {
            return ResponseEntity.ok(List.of(Map.of(
                "status", "PROFILE_INCOMPLETE",
                "message", "Please select or set your field location in settings to view indicative market prices.",
                "dataset_type", "Indicative Market Prices",
                "disclaimer", "Prototype Dataset — verify with local mandi before making trading decisions."
            )));
        }

        String loc = location.toLowerCase();
        List<Map<String, Object>> list = new ArrayList<>();

        if (loc.contains("madurai") || loc.contains("tamil nadu") || loc.contains("perambalur")) {
            list.add(Map.of("crop", "Ponni Paddy", "icon", "🌾", "market", "Madurai Central Market", "today", "₹2,650", "today_val", 2650, "avg_7d", "₹2,480", "move", "▲ 6.9%", "trend", "positive", "distance", "8 km", "dataset_type", "Indicative Market Prices", "disclaimer", "Prototype Dataset — verify with local mandi before making trading decisions."));
            list.add(Map.of("crop", "Small Onion (Shallot)", "icon", "🧅", "market", "Dindigul APMC", "today", "₹4,800", "today_val", 4800, "avg_7d", "₹4,450", "move", "▲ 7.8%", "trend", "positive", "distance", "38 km", "dataset_type", "Indicative Market Prices", "disclaimer", "Prototype Dataset — verify with local mandi before making trading decisions."));
            list.add(Map.of("crop", "G9 Banana", "icon", "🍌", "market", "Theni Mandi", "today", "₹2,100", "today_val", 2100, "avg_7d", "₹2,020", "move", "▲ 3.9%", "trend", "positive", "distance", "45 km", "dataset_type", "Indicative Market Prices", "disclaimer", "Prototype Dataset — verify with local mandi before making trading decisions."));
            list.add(Map.of("crop", "Coconut", "icon", "🥥", "market", "Pollachi APMC", "today", "₹3,400", "today_val", 3400, "avg_7d", "₹3,320", "move", "▲ 2.4%", "trend", "positive", "distance", "95 km", "dataset_type", "Indicative Market Prices", "disclaimer", "Prototype Dataset — verify with local mandi before making trading decisions."));
            list.add(Map.of("crop", "Tomato", "icon", "🍅", "market", "Madurai Central Market", "today", "₹2,350", "today_val", 2350, "avg_7d", "₹2,420", "move", "▼ 2.8%", "trend", "negative", "distance", "8 km", "dataset_type", "Indicative Market Prices", "disclaimer", "Prototype Dataset — verify with local mandi before making trading decisions."));
        } else if (loc.contains("nashik") || loc.contains("maharashtra") || loc.contains("pune")) {
            list.add(Map.of("crop", "Onion", "icon", "🧅", "market", "Lasalgaon APMC", "today", "₹2,150", "today_val", 2150, "avg_7d", "₹1,980", "move", "▲ 8.5%", "trend", "positive", "distance", "24 km", "dataset_type", "Indicative Market Prices", "disclaimer", "Prototype Dataset — verify with local mandi before making trading decisions."));
            list.add(Map.of("crop", "Tomato", "icon", "🍅", "market", "Pimpalgaon APMC", "today", "₹2,620", "today_val", 2620, "avg_7d", "₹2,450", "move", "▲ 6.9%", "trend", "positive", "distance", "18 km", "dataset_type", "Indicative Market Prices", "disclaimer", "Prototype Dataset — verify with local mandi before making trading decisions."));
            list.add(Map.of("crop", "Grapes", "icon", "🍇", "market", "Nashik Market", "today", "₹5,400", "today_val", 5400, "avg_7d", "₹5,200", "move", "▲ 3.8%", "trend", "positive", "distance", "12 km", "dataset_type", "Indicative Market Prices", "disclaimer", "Prototype Dataset — verify with local mandi before making trading decisions."));
        } else {
            String dist = location.split(",")[0].trim();
            list.add(Map.of("crop", "Ponni Paddy", "icon", "🌾", "market", dist + " APMC", "today", "₹2,650", "today_val", 2650, "avg_7d", "₹2,480", "move", "▲ 6.9%", "trend", "positive", "distance", "6 km", "dataset_type", "Indicative Market Prices", "disclaimer", "Prototype Dataset — verify with local mandi before making trading decisions."));
            list.add(Map.of("crop", "Small Onion", "icon", "🧅", "market", dist + " Mandi", "today", "₹4,850", "today_val", 4850, "avg_7d", "₹4,500", "move", "▲ 7.8%", "trend", "positive", "distance", "12 km", "dataset_type", "Indicative Market Prices", "disclaimer", "Prototype Dataset — verify with local mandi before making trading decisions."));
            list.add(Map.of("crop", "Tomato", "icon", "🍅", "market", dist + " APMC", "today", "₹2,350", "today_val", 2350, "avg_7d", "₹2,420", "move", "▼ 2.8%", "trend", "negative", "distance", "8 km", "dataset_type", "Indicative Market Prices", "disclaimer", "Prototype Dataset — verify with local mandi before making trading decisions."));
        }

        return ResponseEntity.ok(list);
    }

    @GetMapping("/opportunity")
    public ResponseEntity<Map<String, Object>> getOpportunity(@RequestParam(required = false) String location) {
        if (location == null || location.isBlank()) {
            return ResponseEntity.ok(Map.of(
                "status", "PROFILE_INCOMPLETE",
                "message", "Please select or set your field location in settings to view market opportunities.",
                "dataset_type", "Indicative Market Prices",
                "disclaimer", "Prototype Dataset — verify with local mandi before making trading decisions."
            ));
        }

        String loc = location.toLowerCase();
        Map<String, Object> op = new HashMap<>();
        String dist = location.split(",")[0].trim();

        if (loc.contains("madurai") || loc.contains("tamil nadu") || loc.contains("perambalur")) {
            op.put("crop", "Small Onion (Shallot)");
            op.put("market", dist + " APMC");
            op.put("price", "₹4,850");
            op.put("unit", "/ quintal");
            op.put("diff_text", dist + " APMC is ₹350 above the 7-day average.");
            op.put("move", "+7.8%");
            op.put("advice", "High wholesale buyer demand across regional trade corridors.");
            op.put("recommendation", "Sell cured dry lots today to capture premium grade prices.");
        } else {
            op.put("crop", "Ponni Paddy");
            op.put("market", dist + " APMC");
            op.put("price", "₹2,650");
            op.put("unit", "/ quintal");
            op.put("diff_text", dist + " APMC is ₹160 above the 7-day average.");
            op.put("move", "+6.1%");
            op.put("advice", "Market prices have been increasing recently. Consider local storage capacity before delaying sale.");
            op.put("recommendation", "Sell ripe lots today; hold green lots for 2-3 days.");
        }

        op.put("dataset_type", "Indicative Market Prices");
        op.put("disclaimer", "Prototype Dataset — verify with local mandi before making trading decisions.");

        return ResponseEntity.ok(op);
    }

    @GetMapping("/trends/{crop}")
    public ResponseEntity<Map<String, Object>> getTrend(@PathVariable String crop) {
        Map<String, Object> trend = new HashMap<>();
        trend.put("crop", crop);
        trend.put("current_price", "₹24/kg (₹2,400/quintal)");
        trend.put("history", List.of(
                Map.of("day", "Day 1", "price", 18),
                Map.of("day", "Day 2", "price", 20),
                Map.of("day", "Day 3", "price", 21),
                Map.of("day", "Day 4", "price", 22),
                Map.of("day", "Day 5", "price", 23),
                Map.of("day", "Day 6", "price", 24),
                Map.of("day", "Today", "price", 24.8)
        ));
        trend.put("direction", "↑ Increasing");
        trend.put("confidence", "High short-term momentum");
        trend.put("dataset_type", "Indicative Market Prices");
        trend.put("disclaimer", "Prototype Dataset — verify with local mandi before making trading decisions.");
        return ResponseEntity.ok(trend);
    }
}
