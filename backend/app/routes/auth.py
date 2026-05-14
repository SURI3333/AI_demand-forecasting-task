from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.schemas.auth import RegisterSchema, LoginSchema
from app.models.user import User
from app.core.database import get_db
from app.core.security import (
    hash_password,
    verify_password,
    create_access_token
)

router = APIRouter(prefix="/auth")


@router.post("/register")
def register(
    data: RegisterSchema,
    db: Session = Depends(get_db)
):
    user = User(
        username=data.username,
        email=data.email,
        password=hash_password(data.password)
    )

    db.add(user)
    db.commit()

    return {"message": "Registered Successfully"}


@router.post("/login")
def login(
    data: LoginSchema,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(
        User.email == data.email
    ).first()

    if not user:
        return {"error": "User not found"}

    if not verify_password(
        data.password,
        user.password
    ):
        return {"error": "Invalid password"}

    token = create_access_token(
        {"sub": user.email}
    )

    return {"access_token": token}