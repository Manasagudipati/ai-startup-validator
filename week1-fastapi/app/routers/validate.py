from fastapi import APIRouter, HTTPException
from app.models.schemas import ValidateRequest, ValidateResponse
from app.services.groq_service import validate_idea
import json

router = APIRouter()

@router.post("/validate-idea", response_model=ValidateResponse)
def validate_startup_idea(req: ValidateRequest):
    """
    Validate a startup idea using Claude AI.
    Returns viability scores, risk breakdown, growth forecast, and recommendations.
    """
    try:
        result = validate_idea(req)
        return result
    except json.JSONDecodeError:
        raise HTTPException(status_code=502, detail="AI returned malformed response. Try again.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
