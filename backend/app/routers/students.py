from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from ..database import get_db
from .. import models, schemas
from ..auth import hash_password, verify_password, create_access_token
from ..deps import get_current_student


router = APIRouter()


def _list_to_csv(items: List[str]) -> str:
    return ",".join([i.strip() for i in items if i.strip()])


def _csv_to_list(csv: str) -> List[str]:
    return [x.strip() for x in (csv or "").split(",") if x.strip()]


@router.post("/register", response_model=schemas.StudentOut, status_code=status.HTTP_201_CREATED)
def register_student(payload: schemas.StudentCreate, db: Session = Depends(get_db)):
    existing = db.query(models.Student).filter(models.Student.email == payload.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    student = models.Student(
        name=payload.name,
        email=payload.email,
        password_hash=hash_password(payload.password),
        skills=_list_to_csv(payload.skills),
        preferences=_list_to_csv(payload.preferences),
    )
    db.add(student)
    db.commit()
    db.refresh(student)
    return schemas.StudentOut(
        id=student.id,
        name=student.name,
        email=student.email,
        skills=_csv_to_list(student.skills),
        preferences=_csv_to_list(student.preferences),
    )


@router.post("/login", response_model=schemas.Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    student = db.query(models.Student).filter(models.Student.email == form_data.username).first()
    if not student or not verify_password(form_data.password, student.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    token = create_access_token({"user_id": student.id})
    return schemas.Token(access_token=token)


@router.get("/me", response_model=schemas.StudentOut)
def me(current: models.Student = Depends(get_current_student)):
    return schemas.StudentOut(
        id=current.id,
        name=current.name,
        email=current.email,
        skills=_csv_to_list(current.skills),
        preferences=_csv_to_list(current.preferences),
    )


@router.put("/preferences", response_model=schemas.StudentOut)
def update_preferences(
    payload: schemas.StudentUpdatePreferences,
    db: Session = Depends(get_db),
    current: models.Student = Depends(get_current_student),
):
    if payload.skills is not None:
        current.skills = _list_to_csv(payload.skills)
    if payload.preferences is not None:
        current.preferences = _list_to_csv(payload.preferences)
    db.add(current)
    db.commit()
    db.refresh(current)
    return schemas.StudentOut(
        id=current.id,
        name=current.name,
        email=current.email,
        skills=_csv_to_list(current.skills),
        preferences=_csv_to_list(current.preferences),
    )


