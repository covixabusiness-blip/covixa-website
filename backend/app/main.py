from fastapi import FastAPI

app = FastAPI(
    title="Covixa AI OS",
    version="0.1.0"
)

@app.get("/")
def root():
    return {
        "message": "Welcome to Covixa AI OS 🚀"
    }

@app.get("/health")
def health():
    return {
        "status": "ok"
    }
