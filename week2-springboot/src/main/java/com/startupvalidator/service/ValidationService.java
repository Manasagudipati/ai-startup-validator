package com.startupvalidator.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.startupvalidator.model.Validation;
import com.startupvalidator.repository.ValidationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ValidationService {

    private final ValidationRepository repository;
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    @Value("${ai.service.url}")
    private String aiServiceUrl;

    // Call FastAPI AI microservice and save result to MySQL
    public Map<String, Object> validateAndSave(String idea, String sector) throws Exception {
        // 1. Build request payload for FastAPI
        Map<String, Object> requestBody = Map.of(
            "idea", idea,
            "sector", sector != null ? sector : "Other"
        );

        // 2. Call Python FastAPI microservice
        @SuppressWarnings("unchecked")
        Map<String, Object> aiResponse = restTemplate.postForObject(
            aiServiceUrl, requestBody, Map.class
        );

        if (aiResponse == null) throw new RuntimeException("AI service returned null");

        // 3. Persist to MySQL
        Validation v = new Validation();
        v.setIdea(idea);
        v.setSector(sector);
        v.setViabilityScore((Integer) aiResponse.get("viability_score"));
        v.setSuccessRate((Integer) aiResponse.get("success_rate"));
        v.setRiskLevel((String) aiResponse.get("risk_level"));
        v.setVerdict((String) aiResponse.get("verdict"));
        v.setFullResponse(objectMapper.writeValueAsString(aiResponse));
        repository.save(v);

        return aiResponse;
    }

    public List<Validation> getHistory() {
        return repository.findTop10ByOrderByCreatedAtDesc();
    }

    public List<Validation> getBySector(String sector) {
        return repository.findBySectorOrderByCreatedAtDesc(sector);
    }
}
