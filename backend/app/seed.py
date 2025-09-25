from sqlalchemy.orm import Session
from .database import SessionLocal, init_db
from . import models


def seed():
    init_db()
    db: Session = SessionLocal()
    try:
        if not db.query(models.Student).first():
            s1 = models.Student(name="Alice", email="alice@example.com", password_hash="$2b$12$yG2LFhOaU5r6h7X0S6oSMe7w9YdRrG7x2mH4Gm7r7qf8f7Vxkq1tK", skills="python, data", preferences="data,1")
            s2 = models.Student(name="Bob", email="bob@example.com", password_hash="$2b$12$yG2LFhOaU5r6h7X0S6oSMe7w9YdRrG7x2mH4Gm7r7qf8f7Vxkq1tK", skills="javascript, web", preferences="web")
            db.add_all([s1, s2])

        if not db.query(models.Internship).first():
            i1 = models.Internship(title="Data Intern", domain="data", company="DataCorp", location="Remote", eligibility="python,sql")
            i2 = models.Internship(title="Web Intern", domain="web", company="WebWorks", location="NYC", eligibility="javascript,react")
            db.add_all([i1, i2])

        db.commit()
    finally:
        db.close()


if __name__ == "__main__":
    seed()


