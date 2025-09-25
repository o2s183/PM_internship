from typing import List, Tuple
from sqlalchemy.orm import Session

from .. import models


def _csv_to_list(csv: str) -> List[str]:
    return [x.strip().lower() for x in (csv or "").split(",") if x.strip()]


def score_match(student: models.Student, internship: models.Internship) -> Tuple[int, int]:
    student_skills = set(_csv_to_list(student.skills))
    eligibility = set(_csv_to_list(internship.eligibility))
    skill_overlap = len(student_skills & eligibility) if eligibility else len(student_skills)

    # preference bonus: if student preferences include internship domain or id
    prefs = _csv_to_list(student.preferences)
    pref_bonus = 0
    if internship.domain.lower() in prefs:
        pref_bonus += 2
    if str(internship.id) in prefs:
        pref_bonus += 3

    return skill_overlap + pref_bonus, pref_bonus


def run_allocation(db: Session) -> list[models.Allocation]:
    students = db.query(models.Student).all()
    internships = db.query(models.Internship).all()

    # Clear previous pending allocations for a fresh run (keep non-pending as history)
    db.query(models.Allocation).filter(models.Allocation.status == "pending").delete()
    db.commit()

    chosen_internships: set[int] = set()
    created_allocations: list[models.Allocation] = []

    for student in students:
        scored = []
        for internship in internships:
            if internship.id in chosen_internships:
                continue
            score, pref_bonus = score_match(student, internship)
            scored.append((score, pref_bonus, internship))
        if not scored:
            continue
        scored.sort(key=lambda t: (t[0], t[1], t[2].id), reverse=True)
        top_internship = scored[0][2]
        chosen_internships.add(top_internship.id)
        alloc = models.Allocation(student_id=student.id, internship_id=top_internship.id, status="allocated")
        db.add(alloc)
        created_allocations.append(alloc)

    db.commit()
    for a in created_allocations:
        db.refresh(a)
    return created_allocations


