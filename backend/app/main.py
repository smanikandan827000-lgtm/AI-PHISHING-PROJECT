from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.database.connection import Base, engine
from backend.app.database import models
from backend.app.routes.scan import router as scan_router
from backend.app.routes.report import router as report_router

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Phishing Website Detection System",
    description="Intelligent phishing URL detection API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(scan_router, prefix="/api", tags=["URL Scanner"])
app.include_router(report_router, prefix="/api", tags=["PDF Reports"])

@app.get("/")
def home():
    return {"message": "AI Phishing Detection API is running"}