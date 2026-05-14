from fastapi import APIRouter, UploadFile, File
import shutil
import os

router = APIRouter(
    prefix="/dataset",
    tags=["Dataset"]
)

@router.post("/upload")
def upload_dataset(file: UploadFile = File(...)):
    os.makedirs("uploads", exist_ok=True)

    with open("uploads/sample.xlsx", "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return {"message": "File uploaded successfully"}