from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from ..database import get_db
from .. import models, schemas


router = APIRouter()


def _list_to_csv(items: List[str]) -> str:
    return ",".join([i.strip() for i in items if i.strip()])


def _csv_to_list(csv: str) -> List[str]:
    return [x.strip() for x in (csv or "").split(",") if x.strip()]


@router.post("/", response_model=schemas.InternshipOut, status_code=status.HTTP_201_CREATED)
def create_internship(payload: schemas.InternshipCreate, db: Session = Depends(get_db)):
    internship = models.Internship(
        title=payload.title,
        domain=payload.domain,
        company=payload.company,
        location=payload.location,
        eligibility=_list_to_csv(payload.eligibility),
    )
    db.add(internship)
    db.commit()
    db.refresh(internship)
    return schemas.InternshipOut(
        id=internship.id,
        title=internship.title,
        domain=internship.domain,
        company=internship.company,
        location=internship.location,
        eligibility=_csv_to_list(internship.eligibility),
    )


@router.get("/", response_model=List[schemas.InternshipOut])
def list_internships(db: Session = Depends(get_db)):
    internships = db.query(models.Internship).all()
    return [
        schemas.InternshipOut(
            id=i.id,
            title=i.title,
            domain=i.domain,
            company=i.company,
            location=i.location,
            eligibility=_csv_to_list(i.eligibility),
        )
        for i in internships
    ]


