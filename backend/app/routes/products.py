from fastapi import APIRouter

router = APIRouter(prefix="/products", tags=["Products"])

@router.get("/")
def get_products():
    return [
        {
            "id": 1,
            "name": "Laptop",
            "description": "Dell i7",
            "price": 65000
        },
        {
            "id": 2,
            "name": "Phone",
            "description": "Samsung",
            "price": 30000
        }
    ]