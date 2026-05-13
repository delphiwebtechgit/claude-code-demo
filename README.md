# Portfolio Website

A phase-wise developer portfolio. Phase 1: static React + Vite frontend, served by Nginx inside Docker, exposed publicly via ngrok.

## Quick Start

### Prerequisites

1. **Docker Desktop** — download from [docker.com](https://www.docker.com/products/docker-desktop/)
   - Install, reboot, verify: `docker --version` and `docker compose version`
2. **ngrok account** — sign up free at [ngrok.com](https://ngrok.com), copy your auth token from the dashboard

### Setup

```powershell
# 1. Clone / navigate to this folder
cd C:\xampp\htdocs\my_profile\projects\portfolio

# 2. Create your .env file
Copy-Item .env.example .env
# Edit .env and paste your NGROK_AUTHTOKEN

# 3. Build and start
docker compose up --build -d

# 4. Get the public URL
start http://localhost:4040
```

The site is also accessible locally at **http://localhost:8080**.

### Development (no Docker)

```powershell
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

### Rebuild after code changes

```powershell
docker compose up --build -d
```

### Teardown

```powershell
docker compose down
```

---

## Project Structure

```
portfolio/
├── frontend/           React + Vite app
│   └── src/
│       ├── data/       JSON data files (Phase 1 data source)
│       ├── services/   api.js — THE phase seam (swap for fetch() in Phase 2)
│       ├── hooks/      useProfile, useProjects, useSkills
│       └── components/ layout/, sections/, ui/
├── nginx.conf          SPA routing + gzip + security headers
├── Dockerfile          Multi-stage: Node build → Nginx serve
├── docker-compose.yml  frontend + ngrok services
├── tasks.md            Build task checklist
└── decisions/          Architecture Decision Records (ADRs)
```

## Phase Roadmap

| Phase | What's added | Key change |
|-------|-------------|-----------|
| **1 (now)** | React frontend + Docker + ngrok | — |
| **2** | Node.js + Express backend | Replace `api.js` imports with `fetch('/api/...')` |
| **3** | PostgreSQL + GitHub API | Add DB service, wire GitHub repos live |

See `decisions/004-phase-architecture.md` for the full transition table.

## Customise Your Data

Edit these files to personalise the portfolio:

- `frontend/src/data/profile.json` — name, bio, email, social links
- `frontend/src/data/projects.json` — project cards
- `frontend/src/data/skills.json` — skills by category

After editing, rebuild the Docker image:
```powershell
docker compose up --build -d
```
