from fastapi import FastAPI

app = FastAPI(title="AI Prompt Engineer API")

@app.get("/")
def root():
    return {"status": "running"}