PM Internship Allocation Scheme - Backend

Requirements:
- FastAPI + SQLAlchemy (SQLite by default)
- JWT auth via python-jose

Quickstart:
1) Create and activate a virtual environment.
2) Install dependencies:
   pip install -r requirements.txt
3) Run database migrations (first run creates tables automatically):
   python -m app.seed  # optional: seeds sample data
4) Start the server:
   uvicorn app.main:app --reload

Environment variables (optional):
- DATABASE_URL: e.g. sqlite:///./app.db (default)
- JWT_SECRET: secret string for signing tokens
- JWT_ALGORITHM: default HS256
- ACCESS_TOKEN_EXPIRE_MINUTES: default 60

Project structure:
- app/
  - main.py
  - database.py
  - models.py
  - schemas.py
  - auth.py
  - deps.py
  - routers/
    - students.py
    - internships.py
    - admin.py
  - services/
    - allocation.py
  - seed.py

Notes:
- Skills and preferences are stored as comma-separated strings.
- Allocation is a simple greedy matcher on skills overlap and preferences.



