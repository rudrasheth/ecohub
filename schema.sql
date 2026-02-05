-- Database Schema for Recycling Production Line Manager Selection System

-- 1. Candidates Table
-- Stores raw profile data.
CREATE TABLE IF NOT EXISTS candidates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    experience_years INT,
    experience_text TEXT,
    skills JSON, -- JSON array of skills
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_exp_years (experience_years) -- Optimization for filtering by experience
);

-- 2. Evaluations Table
-- Stores the Quantitative and Qualitative scores from the AI Agent.
CREATE TABLE IF NOT EXISTS evaluations (
    evaluation_id INT AUTO_INCREMENT PRIMARY KEY,
    candidate_id INT NOT NULL,
    crisis_score INT CHECK (crisis_score BETWEEN 0 AND 100),
    sustainability_score INT CHECK (sustainability_score BETWEEN 0 AND 100),
    motivation_score INT CHECK (motivation_score BETWEEN 0 AND 100),
    ai_notes TEXT, -- Detailed text rationale from the AI analysis
    evaluated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE,
    INDEX idx_scores (crisis_score, sustainability_score, motivation_score) -- Optimization for analytical queries
);

-- 3. Rankings Table
-- Stores the computed leaderboard position.
CREATE TABLE IF NOT EXISTS rankings (
    candidate_id INT PRIMARY KEY,
    overall_score DECIMAL(5,2),
    rank_position INT,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE,
    INDEX idx_overall_score (overall_score DESC) -- Critical for fast Leaderboard retrieval
);

-- 4. Trigger for Auto-Updating Rankings
-- Automatically calculates the overall score when an evaluation is inserted.
DELIMITER //
CREATE TRIGGER after_evaluation_insert
AFTER INSERT ON evaluations
FOR EACH ROW
BEGIN
    INSERT INTO rankings (candidate_id, overall_score, last_updated)
    VALUES (
        NEW.candidate_id, 
        (NEW.crisis_score + NEW.sustainability_score + NEW.motivation_score) / 3.0,
        NOW()
    )
    ON DUPLICATE KEY UPDATE 
        overall_score = VALUES(overall_score),
        last_updated = NOW();
END;
//
DELIMITER ;
