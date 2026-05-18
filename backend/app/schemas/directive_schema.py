from pydantic import BaseModel

class DirectiveCreate(BaseModel):
    patient_name: str
    medical_preferences: str
    life_support_choice: str