from sqlalchemy import Column, Integer, String, Text
from app.database import Base

class Directive(Base):
    __tablename__ = "directives"

    id = Column(Integer, primary_key=True, index=True)
    patient_name = Column(String, index=True)
    medical_preferences = Column(Text)
    life_support_choice = Column(String)