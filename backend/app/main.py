from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.database import (
    Base,
    engine
)

from app.routes import (
    auth,
    dataset,
    forecast,
    dashboard,
    reports,
    products
)

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Demand Forecasting"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(auth.router)
app.include_router(dataset.router)
app.include_router(forecast.router)
app.include_router(dashboard.router)
app.include_router(reports.router)
app.include_router(products.router)

@app.get("/")
def home():
    return {
        "message":
        "AI Demand Forecasting API Running"
    }