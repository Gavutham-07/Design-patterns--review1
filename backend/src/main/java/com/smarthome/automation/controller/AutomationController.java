package com.smarthome.automation.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/automations")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AutomationController {

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getMockAutomations() {
        return ResponseEntity.ok(List.of(
            Map.of("id", "1", "name", "Turn on lights when motion detected", "status", "ACTIVE", "condition", "Motion == true", "action", "Lights ON"),
            Map.of("id", "2", "name", "Turn on AC when temp > 25", "status", "INACTIVE", "condition", "Temperature > 25", "action", "AC ON")
        ));
    }
}
