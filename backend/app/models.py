from sqlalchemy import Column, Integer, String, ForeignKey, Text, UniqueConstraint
from sqlalchemy.orm import relationship, Mapped, mapped_column
from .database import Base


class Student(Base):
    __tablename__ = "students"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(120), nullable=False)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    password_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    skills: Mapped[str] = mapped_column(Text, default="")  # comma-separated
    preferences: Mapped[str] = mapped_column(Text, default="")  # comma-separated internship ids or domains

    allocations: Mapped[list["Allocation"]] = relationship("Allocation", back_populates="student")


class Internship(Base):
    __tablename__ = "internships"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    domain: Mapped[str] = mapped_column(String(120), index=True)
    company: Mapped[str] = mapped_column(String(200))
    location: Mapped[str] = mapped_column(String(200))
    eligibility: Mapped[str] = mapped_column(Text, default="")  # e.g., required skills (comma-separated)

    allocations: Mapped[list["Allocation"]] = relationship("Allocation", back_populates="internship")


class Allocation(Base):
    __tablename__ = "allocations"
    __table_args__ = (
        UniqueConstraint("student_id", "internship_id", name="uq_student_internship"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    student_id: Mapped[int] = mapped_column(ForeignKey("students.id", ondelete="CASCADE"))
    internship_id: Mapped[int] = mapped_column(ForeignKey("internships.id", ondelete="CASCADE"))
    status: Mapped[str] = mapped_column(String(50), default="pending")

    student: Mapped[Student] = relationship("Student", back_populates="allocations")
    internship: Mapped[Internship] = relationship("Internship", back_populates="allocations")


