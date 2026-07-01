package com.startupvalidator.controller;

import com.startupvalidator.model.Validation;
import com.startupvalidator.service.ValidationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = {"http://localhost:3000", "https://ai-startup-validator-amber.vercel.app"})
@RequiredArgsConstructor
public class ValidationController {

    private final ValidationService service;

    // POST /api/v1/validate  →  calls FastAPI + saves to MySQL
    @PostMapping("/validate")
    public ResponseEntity<?> validate(@RequestBody Map<String, String> body) {
        try {
            String idea = body.get("idea");
            String sector = body.get("sector");
            Map<String, Object> result = service.validateAndSave(idea, sector);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                .body(Map.of("error", e.getMessage()));
        }
    }

    // GET /api/v1/history  →  last 10 validations from MySQL
    @GetMapping("/history")
    public ResponseEntity<List<Validation>> history() {
        return ResponseEntity.ok(service.getHistory());
    }

    // GET /api/v1/history?sector=FinTech
    @GetMapping("/history/sector/{sector}")
    public ResponseEntity<List<Validation>> bySector(@PathVariable String sector) {
        return ResponseEntity.ok(service.getBySector(sector));
    }
}
