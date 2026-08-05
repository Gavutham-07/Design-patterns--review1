package com.smarthome.decision.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/logs")
@CrossOrigin(origins = "*", maxAge = 3600)
public class DecisionLogController {

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getMockLogs() {
        return ResponseEntity.ok(List.of(
            Map.of("id", "1", "timestamp", "2026-08-05T10:00:00", "device", "Living Room Light", "action", "Turned ON", "reason", "Motion detected in Living Room"),
            Map.of("id", "2", "timestamp", "2026-08-05T10:15:00", "device", "Thermostat", "action", "Set to 24C", "reason", "Temperature dropped below threshold")
        ));
    }
}
