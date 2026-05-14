from fastapi import APIRouter
from fastapi.responses import FileResponse

router = APIRouter(prefix="/reports")

@router.get("/excel")
def get_excel():
    return FileResponse(
        "uploads/sample.xlsx",
        filename="report.xlsx"
    )