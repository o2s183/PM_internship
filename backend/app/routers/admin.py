from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from .. import models, schemas
from ..services.allocation import run_allocation


router = APIRouter()


@router.post("/allocate", response_model=List[schemas.AllocationOut])
def allocate(db: Session = Depends(get_db)):
    allocations = run_allocation(db)
    return [
        schemas.AllocationOut(
            id=a.id, student_id=a.student_id, internship_id=a.internship_id, status=a.status
        )
        for a in allocations
    ]


@router.get("/allocations", response_model=List[schemas.AllocationOut])
def list_allocations(db: Session = Depends(get_db)):
    rows = db.query(models.Allocation).all()
    return [
        schemas.AllocationOut(
            id=a.id, student_id=a.student_id, internship_id=a.internship_id, status=a.status
        )
        for a in rows
    ]


