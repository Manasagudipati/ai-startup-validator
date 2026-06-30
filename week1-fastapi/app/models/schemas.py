from pydantic import BaseModel, Field
from typing import Optional, List, Dict
from enum import Enum

class RiskLevel(str, Enum):
    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"

class Sector(str, Enum):
    SAAS = "SaaS"
    FINTECH = "FinTech"
    HEALTHTECH = "HealthTech"
    EDTECH = "EdTech"
    AGRITECH = "AgriTech"
    ECOMMERCE = "E-Commerce"
    AI_ML = "AI/ML"
    LOGISTICS = "Logistics"
    OTHER = "Other"

# ── Request ──────────────────────────────────────────────
class ValidateRequest(BaseModel):
    idea: str = Field(..., min_length=20, max_length=2000,
                      example="An AI-powered platform that matches freelance developers with micro-projects for Indian SMEs via UPI escrow")
    sector: Optional[Sector] = None
    target_market: Optional[str] = Field(None, example="India")

# ── Sub-models ───────────────────────────────────────────
class Insight(BaseModel):
    type: str          # "risk" | "opp" | "fix"
    title: str
    text: str

class Resource(BaseModel):
    label: str
    url: str

class SWOT(BaseModel):
    strengths: List[str]
    weaknesses: List[str]
    opportunities: List[str]
    threats: List[str]

# ── Response ─────────────────────────────────────────────
class ValidateResponse(BaseModel):
    idea: str
    sector: Optional[str]
    viability_score: int = Field(..., ge=0, le=100)
    success_rate: int    = Field(..., ge=0, le=100)
    risk_level: RiskLevel
    verdict: str
    risk_breakdown: Dict[str, int]   # e.g. {"Market risk": 65, ...}
    growth_forecast: List[int]        # 5 values, Y1-Y5 index
    dimensions: Dict[str, int]        # radar chart scores 1-10
    insights: List[Insight]
    resources: List[Resource]
    swot: SWOT
