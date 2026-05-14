from fastapi import APIRouter
import pandas as pd
from app.services.forecasting import forecast

router = APIRouter(prefix="/forecast")

@router.post("/predict")
def predict():
    df = pd.read_excel("uploads/sample.xlsx")
    preds = forecast(df)
    return {"predictions": preds}