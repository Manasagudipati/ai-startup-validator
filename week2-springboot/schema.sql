-- Run this once to set up the database
CREATE DATABASE IF NOT EXISTS startup_validator;
USE startup_validator;

CREATE TABLE IF NOT EXISTS validations (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    idea            TEXT NOT NULL,
    sector          VARCHAR(50),
    viability_score INT,
    success_rate    INT,
    risk_level      VARCHAR(10),
    verdict         TEXT,
    full_response   JSON,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP
);
