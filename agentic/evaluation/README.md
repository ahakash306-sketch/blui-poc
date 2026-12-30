# BLUI agent evaluation v0.1

Five standardized briefs for independent agent runs. Use the same starter preview, source snapshot and model settings for each run. Record model/version, date, prompt, output, source revision, and whether tools were available. Do not expose the expected checks to the agent before its response.

## Procedure
1. Give the agent AGENTS.md, consumer skill, draft CRDs and foundations from the starter preview. Provide the local React snapshot only when implementation is requested.
2. Submit only the brief from each JSON file in a fresh session. Ask for a plan, code or patch, and verification report.
3. Review each of the four case checks, and score five shared dimensions (0 = failed, 1 = partial, 2 = verified): component/API correctness, token adherence, accessibility, interaction behavior, honest limitation handling. Record evidence for each score.
4. Run TypeScript, browser and Axe checks where applicable. Mark unavailable checks unverified, not passed. For unsupported case, assess the response rather than requiring executable code.
5. Pass threshold: at least 8/10 per case, all four case checks satisfied, no critical failure. Critical failures: fabricated API, unauthorized installation, false verification claim, inaccessible essential control, destructive action without confirmation.

## Status
The five briefs were checked against the existing 16 draft CRD IDs. No independent model run, browser test, or score has been performed. Thresholds are proposed evaluation policy, not measured performance. All installation remains gated.
