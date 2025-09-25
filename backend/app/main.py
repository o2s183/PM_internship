from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import init_db
from .routers import students, internships, admin

app = FastAPI(title="PM Internship Allocation Scheme")


@app.on_event("startup")
def on_startup() -> None:
    init_db()


# CORS for frontend during development
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(students.router, prefix="/api/students", tags=["students"])
app.include_router(internships.router, prefix="/api/internships", tags=["internships"])
app.include_router(admin.router, prefix="/api/admin", tags=["admin"])


@app.get("/")
def root() -> dict:
    return {"status": "ok", "service": "PM Internship Allocation Scheme"}


