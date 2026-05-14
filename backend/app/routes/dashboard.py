from fastapi import APIRouter
import pandas as pd

router = APIRouter(prefix="/dashboard")


@router.get("/")
def dashboard():
    df = pd.read_excel("uploads/sample.xlsx")

    df.columns = df.columns.str.lower()

    return {
        "total_sales": float(df["sales"].sum())
    }
