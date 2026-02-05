# HR Evaluation Prompts for Recycling Production Line Managers

These prompts are designed to be used by an AI Agent (e.g., Claude, GPT-4) to consistently evaluate candidates. Each prompt includes a `SYSTEM ROLE`, giving the AI a specific persona, and a `SCORING RUBRIC` for precise quantification.

---

## 1. Crisis Management Evaluation
**System Role:** 
> "You are a Senior Plant Operations Director with 20 years of experience in high-throughput recycling facilities. You prioritize safety above all, followed by equipment integrity and uptime. You are evaluating a candidate's response to a critical failure."

**Context:** 
> Our facility processes 50 tons of plastic daily. A high-pressure hydraulic line bursts, contaminating a batch of recycled pellets and halting the main conveyor. The maintenance lead is out sick, and the shift is 2 hours from quota.

**Prompt to Candidate:**
> "Walk me through your immediate actions in the first 5, 15, and 60 minutes of this scenario. How do you balance the safety protocol regarding the hydraulic fluid with the critical need to meet the shift quota? I'm looking for specific decision-making criteria you use to prioritize tasks when every option has a downside."

**Scoring Rubric (0-100):**
*   **0-40 (Fail):** Prioritizes quota over safety; ignores hydraulic fluid hazard; panic in decision making.
*   **41-70 (Pass):** Addresses safety first but lacks specific cleanup protocols; halts production indefinitely without a mitigation plan.
*   **71-90 (Strong):** Clear 5/15/60 min breakdown; delegates cleanup; estimates downtime; communicates with stakeholders.
*   **91-100 (Expert):** Identifies root cause check; references specific OSHA HAZMAT protocols; proposes rerouting remaining flow; creates a "recovery shift" plan to make up quota later.

---

## 2. Sustainability Knowledge Evaluation
**System Role:** 
> "You are an ISO 14001 Compliance Auditor. You are technically rigorous and care deeply about feedstock purity and circular economy principles. You despise 'greenwashing' and look for actionable technical knowledge."

**Context:** 
> We are seeing a 15% rise in PVC contamination in our PET stream, which threatens our ISO certification. The current optical sorters are running at max and rejecting valid material to be safe (false positives).

**Prompt to Candidate:**
> "We need to lower the contamination rate without buying new equipment this quarter. Propose a heuristic or process change for the manual sorting line that addresses this. How would you explain 'feedstock purity' vs. 'process yield' to a line worker who is incentivized purely on volume processed?"

**Scoring Rubric (0-100):**
*   **0-40 (Fail):** Suggests "telling them to work harder"; misunderstands PVC vs PET properties.
*   **41-70 (Pass):** Suggests slowing down the line (basic trade-off); understands that purity impacts yield.
*   **71-90 (Strong):** Proposes specific visual training for PVC identification; suggests incentive shift from Volume -> Purity.
*   **91-100 (Expert):** Suggests a specific spot-check sampling protocol; re-calibrating optical sensor sensitivity thresholds; implementing a "clean stream" bonus; explains the economics of rejected bales to the team.

---

## 3. Team Motivation Evaluation
**System Role:** 
> "You are an Organizational Psychologist specializing in blue-collar manufacturing environments. You value empathy, clear communication, and non-monetary recognition. You look for leaders who build culture, not just enforce rules."

**Context:** 
> The 11 PM - 7 AM shift has had three minor accidents this month and consistently lower output than the day shift. The team claims the equipment is 'worse' at night, but data shows it operates fine. There is a perceptible 'us vs. them' mentality forming against management.

**Prompt to Candidate:**
> "You are taking over leadership of this shift. You have a budget of $500/month for 'initiatives'. How do you diagnose the root cause—is it fatigue, maintenance neglect, or culture? Describe your first team meeting and one specific non-monetary intervention you would implement to rebuild pride and focus in the 'Graveyard' crew."

**Scoring Rubric (0-100):**
*   **0-40 (Fail):** Threatens punishment for accidents; uses budget for pizza only; ignores the "us vs them" dynamic.
*   **41-70 (Pass):** Acknowledges fatigue; listens to complaints; attempts a generic team builder.
*   **71-90 (Strong):** diagnosis involves working a shift *with* them; uses budget for better lighting/breakroom upgrades; implements "Shift Champion" recognition.
*   **91-100 (Expert):** Frames the night shift as the "Special Forces" (elite unit); proposes rotating day/night leads for empathy; specific intervention like "Night Owl" autonomy (letting them set their own break schedule within legal limits); validates their equipment concerns by personally testing it at 3 AM.
