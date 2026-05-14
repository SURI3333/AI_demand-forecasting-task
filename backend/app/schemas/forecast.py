from pydantic import BaseModel
from typing import List


class ForecastResponse(BaseModel):
    predictions: List[float]