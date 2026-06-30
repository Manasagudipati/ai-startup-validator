from dotenv import load_dotenv
load_dotenv()
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import validate

app = FastAPI(
    title="AI Startup Validator",
    description="Validates startup ideas using Claude AI",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(validate.router, prefix="/api/v1", tags=["validate"])

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "ai-startup-validator"}
