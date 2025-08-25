from fastapi import FastAPI
from pydantic import BaseModel
from typing import List

app = FastAPI()

class LearningPathRequest(BaseModel):
    user_id: str
    target_role: str | None = None

class FeedbackRequest(BaseModel):
    user_id: str
    item_id: str
    rating: int

@app.get("/health")
def health():
    return {"ok": True}

@app.post("/path")
def generate_path(req: LearningPathRequest):
    # Stub learning path
    items = [
        {"id": "course-react", "title": "React Fundamentals", "type": "course"},
        {"id": "course-node", "title": "Node.js APIs", "type": "course"},
        {"id": "cert-js", "title": "JavaScript Certification", "type": "cert"},
    ]
    return {"user_id": req.user_id, "items": items}

@app.post("/feedback")
def feedback(req: FeedbackRequest):
    # Stub RL feedback sink
    return {"ack": True}
