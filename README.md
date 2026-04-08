## InfluConnect

InfluConnect is a full-stack platform designed to connect **brands** and **influencers**, helping them discover each other, manage collaborations, and track campaign performance.

- **Backend**: Django + Django REST Framework
- **Frontend**: Next.js (App Router) + Tailwind CSS
- **Database**: PostgreSQL
- **Containerisation**: Docker + Docker Compose

### Project structure

- **backend**: Django project and API
  - `influconnect/`: Django project (settings, URLs, ASGI/WSGI)
  - `api/`: Django REST Framework app with example `Influencer` and `Brand` resources
  - `manage.py`: Django management entrypoint
  - `requirements.txt`: Python dependencies (Django, DRF, PostgreSQL driver)
- **frontend**: Next.js + Tailwind app
  - `app/`: App Router pages (`layout.tsx`, `page.tsx`)
  - `styles/globals.css`: Tailwind base styles
  - `tailwind.config.ts`, `postcss.config.mjs`, `tsconfig.json`, `next.config.mjs`
  - `package.json`: Node/Next.js/Tailwind dependencies and scripts
- **docker**:
  - `backend.Dockerfile`: Image for Django/DRF backend
  - `frontend.Dockerfile`: Image for Next.js frontend
  - `docker-compose.yml`: Local stack with PostgreSQL, backend, and frontend
- **docs**:
  - `architecture.md`: High-level system and directory overview

### Getting started (high level)

These are indicative steps; you can adjust to fit your own tooling and workflow.

- **Backend**
  - Create and activate a virtual environment.
  - Install Python dependencies with:
    - `pip install -r backend/requirements.txt`
  - Run migrations and start the dev server from `backend/`:
    - `python manage.py migrate`
    - `python manage.py runserver`

- **Frontend**
  - From the `frontend/` directory, install dependencies:
    - `npm install`
  - Start the Next.js dev server:
    - `npm run dev`

- **Docker (optional)**
  - From the `docker/` directory, run:
    - `docker compose up --build`
  - This will start PostgreSQL, the Django backend, and the Next.js frontend together.

### Next steps

- Extend the Django models and serializers under `backend/api/` to cover your full InfluConnect domain.
- Add authenticated endpoints, filtering, and search to the API.
- Build out frontend pages, forms, and dashboards in the Next.js `app/` directory to consume the REST API.
