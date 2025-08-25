from fastapi import FastAPI
from pydantic import BaseModel
from typing import List

app = FastAPI()

class RecommendRequest(BaseModel):
    user_id: str
    skills: List[str] = []
    interests: List[str] = []

@app.get("/health")
def health():
    return {"ok": True}

@app.post("/infer")
def infer(req: RecommendRequest):
    # Stub logic combining skills/interests
    suggestions = [
        {"role": "Frontend Developer", "match": 0.9},
        {"role": "Backend Developer", "match": 0.86},
        {"role": "Data Analyst", "match": 0.83},
    ]
    return {"user_id": req.user_id, "suggestions": suggestions}
