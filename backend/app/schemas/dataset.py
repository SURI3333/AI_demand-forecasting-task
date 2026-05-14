from pydantic import BaseModel


class DatasetResponse(BaseModel):
    filename: str
    filepath: str