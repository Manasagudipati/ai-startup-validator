import json
import os
from groq import Groq
from app.models.schemas import ValidateRequest, ValidateResponse, Insight, Resource, RiskLevel, SWOT

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

SYSTEM_PROMPT = """You are a senior startup analyst with deep knowledge of global and Indian markets.
Analyze startup ideas objectively, considering current business trends, competition, regulation, and funding environment.
Always return ONLY valid JSON — no markdown, no backticks, no explanation, no preamble."""

def build_prompt(req: ValidateRequest) -> str:
    sector_hint = f"\nSector: {req.sector}" if req.sector else ""
    market_hint = f"\nTarget market: {req.target_market}" if req.target_market else ""
    return f"""Analyze this startup idea and return ONLY a valid JSON object, nothing else.

Startup idea: "{req.idea}"{sector_hint}{market_hint}

Return exactly this JSON structure:
{{
  "viabilityScore": <integer 1-100>,
  "successRate": <integer 1-100>,
  "riskLevel": "<Low|Medium|High>",
  "verdict": "<one sentence overall verdict>",
  "riskBreakdown": {{
    "Market risk": <integer 1-100>,
    "Competition": <integer 1-100>,
    "Execution": <integer 1-100>,
    "Funding": <integer 1-100>,
    "Regulation": <integer 1-100>
  }},
  "growthForecast": [<Y1 index 0-100>, <Y2>, <Y3>, <Y4>, <Y5>],
  "dimensions": {{
    "Market size": <1-10>,
    "Innovation": <1-10>,
    "Scalability": <1-10>,
    "Monetization": <1-10>,
    "Team fit": <1-10>
  }},
  "insights": [
    {{"type":"risk","title":"<title>","text":"<1-2 sentence insight>"}},
    {{"type":"opp","title":"<title>","text":"<1-2 sentence insight>"}},
    {{"type":"fix","title":"<title>","text":"<1-2 sentence insight>"}},
    {{"type":"risk","title":"<title>","text":"<1-2 sentence insight>"}},
    {{"type":"opp","title":"<title>","text":"<1-2 sentence insight>"}},
    {{"type":"fix","title":"<title>","text":"<1-2 sentence insight>"}}
  ],
  "resources": [
    {{"label":"<resource name>","url":"<real url>"}},
    {{"label":"<resource name>","url":"<real url>"}},
    {{"label":"<resource name>","url":"<real url>"}},
    {{"label":"<resource name>","url":"<real url>"}}
  ],
  "swot": {{
    "strengths": ["<short point>", "<short point>", "<short point>"],
    "weaknesses": ["<short point>", "<short point>", "<short point>"],
    "opportunities": ["<short point>", "<short point>", "<short point>"],
    "threats": ["<short point>", "<short point>", "<short point>"]
  }}
}}

Return ONLY the JSON object above with real values filled in. No markdown formatting, no code fences."""

def validate_idea(req: ValidateRequest) -> ValidateResponse:
    completion = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": build_prompt(req)}
        ],
        temperature=0.7,
        max_tokens=2048,
        response_format={"type": "json_object"}
    )

    raw = completion.choices[0].message.content.strip()
    data = json.loads(raw)

    return ValidateResponse(
        idea=req.idea,
        sector=req.sector,
        viability_score=data["viabilityScore"],
        success_rate=data["successRate"],
        risk_level=RiskLevel(data["riskLevel"]),
        verdict=data["verdict"],
        risk_breakdown=data["riskBreakdown"],
        growth_forecast=data["growthForecast"],
        dimensions=data["dimensions"],
        insights=[Insight(**i) for i in data["insights"]],
        resources=[Resource(**r) for r in data["resources"]],
        swot=SWOT(**data["swot"]),
    )