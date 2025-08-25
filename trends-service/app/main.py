from fastapi import FastAPI

app = FastAPI()

@app.get("/health")
def health():
    return {"ok": True}

@app.get("/popular-skills")
def popular_skills():
    # Stub data; replace with Scrapy/BS4 aggregation
    return {"skills": ["ReactJS", "Node.js", "Express", "TensorFlow", "Python", "SQL"]}
