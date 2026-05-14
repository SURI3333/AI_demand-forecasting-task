from sqlalchemy import Column, Integer, String
from app.core.database import Base


class Dataset(Base):
    __tablename__ = "datasets"

    id = Column(Integer, primary_key=True)

    filename = Column(String(255))

    filepath = Column(String(255))