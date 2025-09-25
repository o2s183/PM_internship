from typing import Optional, List
from pydantic import BaseModel, EmailStr, Field


# Auth
class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    user_id: int


# Students
class StudentBase(BaseModel):
    name: str
    email: EmailStr
    skills: List[str] = Field(default_factory=list)
    preferences: List[str] = Field(default_factory=list)


class StudentCreate(StudentBase):
    password: str


class StudentLogin(BaseModel):
    email: EmailStr
    password: str


class StudentUpdatePreferences(BaseModel):
    skills: Optional[List[str]] = None
    preferences: Optional[List[str]] = None


class StudentOut(BaseModel):
    id: int
    name: str
    email: EmailStr
    skills: List[str]
    preferences: List[str]

    class Config:
        from_attributes = True


# Internships
class InternshipBase(BaseModel):
    title: str
    domain: str
    company: str
    location: str
    eligibility: List[str] = Field(default_factory=list)


class InternshipCreate(InternshipBase):
    pass


class InternshipOut(InternshipBase):
    id: int

    class Config:
        from_attributes = True


# Allocations
class AllocationOut(BaseModel):
    id: int
    student_id: int
    internship_id: int
    status: str

    class Config:
        from_attributes = True


