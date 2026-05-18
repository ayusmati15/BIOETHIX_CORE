from fastapi import APIRouter
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models.directive import Directive
from app.schemas.directive_schema import DirectiveCreate

router = APIRouter()

@router.post("/directive/create")
def create_directive(data: DirectiveCreate):

    db: Session = SessionLocal()

    directive = Directive(
        patient_name=data.patient_name,
        medical_preferences=data.medical_preferences,
        life_support_choice=data.life_support_choice
    )

    db.add(directive)
    db.commit()
    db.refresh(directive)

    return {
        "message": "Directive Created",
        "directive_id": directive.id
    }