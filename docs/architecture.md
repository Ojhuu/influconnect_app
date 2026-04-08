# InfluConnect Architecture Overview

InfluConnect is a full-stack platform built with:

- **Backend**: Django + Django REST Framework
- **Frontend**: Next.js (App Router) + Tailwind CSS
- **Database**: PostgreSQL
- **Containerisation**: Docker + Docker Compose

## High-level layout

- **backend**: Django project (`influconnect`) and API app (`api`) exposing REST endpoints for influencers, brands, and future modules.
- **frontend**: Next.js app with a Tailwind-based UI that will consume the `/api` endpoints.
- **docker**: Dockerfiles for backend and frontend plus a `docker-compose.yml` to orchestrate app + Postgres locally.
- **docs**: Project documentation and design notes.
