# SaakhSetu / Arbix AI Agricultural Loan Scoring Platform

SaakhSetu is a full-stack agricultural loan scoring demo for the Arbix AI practical exercise. It includes a Django REST API for deterministic farmer credit scoring and a React/Vite frontend styled around the supplied green-and-white agri-fintech UI references.

## Tech Stack

- Backend: Python, Django 5, Django REST Framework, SQLite locally, Supabase Postgres in production, django-cors-headers
- Frontend: React, Vite, React Router, Axios, Recharts, Lucide icons, CSS
- Persistence: SQLite locally or Supabase Postgres via `DATABASE_URL`
- Tests: Django unit/API tests

## Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py test
python manage.py runserver
```

The API runs at `http://localhost:8000`.

## Supabase + Render Backend Deployment

The backend is ready for Supabase Postgres and Render. Do not commit Supabase credentials. Add them as Render environment variables.

1. Create a Supabase project.
2. In Supabase, copy the Postgres connection string. Prefer the transaction pooler URL for hosted deployments, and make sure SSL is required.
3. In Render, create a new Web Service from this repo.
4. Set the service root directory to `backend` if you create it manually, or use the included root `render.yaml` blueprint.
5. Use these Render commands:

```bash
Build Command: pip install -r requirements.txt && python manage.py collectstatic --noinput
Start Command: python manage.py migrate && gunicorn scoring_project.wsgi:application --bind 0.0.0.0:$PORT
```

6. Add these Render environment variables:

```bash
DEBUG=False
SECRET_KEY=<generate-a-long-random-secret>
DATABASE_URL=<your-supabase-postgres-url-with-sslmode=require>
ALLOWED_HOSTS=localhost,127.0.0.1,.onrender.com
CORS_ALLOWED_ORIGINS=https://your-vercel-app.vercel.app
CSRF_TRUSTED_ORIGINS=https://your-vercel-app.vercel.app
SECURE_SSL_REDIRECT=True
```

Supabase URL example shape:

```bash
postgresql://postgres.PROJECT_REF:PASSWORD@aws-0-region.pooler.supabase.com:6543/postgres?sslmode=require
```

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The frontend runs at `http://localhost:5173`.

`frontend/.env` should contain:

```bash
VITE_API_BASE_URL=http://localhost:8000
```

## Vercel Frontend Deployment

Deploy the frontend as a Vercel project with `frontend` as the root directory.

Vercel settings:

```bash
Framework Preset: Vite
Root Directory: frontend
Build Command: npm run build
Output Directory: dist
```

Add this Vercel environment variable:

```bash
VITE_API_BASE_URL=https://your-render-backend.onrender.com
```

After Vercel gives you the frontend URL, add that exact URL to Render:

```bash
CORS_ALLOWED_ORIGINS=https://your-vercel-app.vercel.app
CSRF_TRUSTED_ORIGINS=https://your-vercel-app.vercel.app
```

## API Documentation

`POST /api/score/`

Request:

```json
{
  "land_area_acres": 6.5,
  "crop_type": "Wheat",
  "repayment_history_score": 85,
  "annual_income_band": "5-10L"
}
```

Response:

```json
{
  "request_id": "uuid",
  "score": 97,
  "reason_codes": ["good_repayment", "large_landholding", "mid_income_band"],
  "timestamp": "2026-05-30T12:15:56.570721+00:00"
}
```

Additional endpoints:

- `GET /api/assessments/`
- `GET /api/assessments/<request_id>/`

## Scoring Logic

The score is deterministic and rule-based. No LLM or external AI API is used for scoring.

- Base score: `50`
- Repayment history: `80-100` adds 30, `50-79` adds 15, `0-49` subtracts 10
- Land area: `>5` adds 10, `2-5` adds 5, `<2` subtracts 5
- Income band: `>10L` adds 10, `5-10L` adds 7, `2-5L` adds 4, `<2L` subtracts 5
- Final score is clamped to `0-100`
- API always returns exactly three reason codes

## Validation Rules

The API returns clear `400` validation responses for missing fields, wrong data types, empty crop type, invalid income band, non-positive land area, and repayment scores outside `0-100`.

## Audit Logging

Every scoring request is logged through `scoring.audit` as structured JSON with request ID, timestamp, scoring inputs, final score, and reason codes. Sensitive authentication or personal secrets are not logged.

## Frontend Features

- Public routes: landing, login, signup
- App routes: dashboard, new assessment, result, history, analytics, assessment details, settings
- Frontend-only mock login routes users to `/dashboard`
- New assessment form posts to Django and routes to `/results/:requestId`
- History/detail pages read from the backend and use polished demo data when the API is empty
- Generated project images live in `frontend/public/images/`

## Design Choices and Tradeoffs

- Used Django/DRF because the user requested Django, even though the original PDF allowed FastAPI or Flask.
- Kept scoring in `scoring_logic.py` so it can be tested and changed independently.
- Used simple mock auth to avoid spending assignment time on account/session infrastructure.
- Used Recharts for dashboard charts and custom CSS/SVG for the score gauge.
- Added demo data for dashboard/history/analytics so the product UI still looks complete before many live assessments exist.

## Time-Box Details

- Start time IST: 30 May 2026, 5:22 PM IST
- End time IST: 30 May 2026, 6:10 PM IST
- Approximate total time spent: 48 minutes

## Completed

- Django REST API with persistence, validation, structured audit logging, and tests
- React frontend with all requested routes and API integration
- Generated visual assets matching the agri-fintech references
- README and LLM disclosure notes
- Backend tests and frontend production build verification

## Skipped

- Real backend authentication, because mock login was acceptable for the assignment and kept the scope focused.
- Real PDF export from the result screen; the button is present as UI-only.
- Docker setup, because the core app and tests were prioritized.

## With 2 More Hours

- Add JWT/session authentication and role-based route guards
- Implement real PDF report generation
- Add code-splitting to reduce the frontend bundle warning from chart libraries
- Add Playwright visual regression checks for the reference-style screens
- Add Docker Compose for one-command local startup

## LLM / Tool Usage Disclosure

Codex was used to read the assignment PDF, scaffold the Django/React application, generate matching visual assets, implement validation and tests, and verify the app. I reviewed tool output by running Django tests, Vite production build, migration checks, and visual inspection of generated images.

Generated image prompts were used only for static UI assets. The backend scoring logic does not call Gemini, Groq, OpenAI, or any external LLM API.
