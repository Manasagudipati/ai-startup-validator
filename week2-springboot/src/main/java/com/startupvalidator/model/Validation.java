package com.startupvalidator.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "validations")
@Data
public class Validation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String idea;

    private String sector;

    private Integer viabilityScore;
    private Integer successRate;
    private String riskLevel;

    @Column(columnDefinition = "TEXT")
    private String verdict;

    // Store full AI response as JSON string for flexibility
    @Column(columnDefinition = "JSON")
    private String fullResponse;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
