# Portfolio Build Tasks

## Phase 1 — Static React Frontend

### Setup & Scaffolding
- [x] Create portfolio/ directory and git init
- [x] Scaffold Vite + React project inside frontend/
- [x] Install dependencies (npm install)
- [x] Create .gitignore, .env.example, decisions/ folder

### Config Files
- [x] Write multi-stage Dockerfile
- [x] Write nginx.conf (SPA routing + gzip + security headers)
- [x] Write docker-compose.yml (frontend + ngrok services)

### Data Layer
- [x] Create src/data/profile.json
- [x] Create src/data/projects.json
- [x] Create src/data/skills.json
- [x] Implement src/services/api.js (Phase 1 JSON reader)
- [x] Implement src/hooks/useProfile.js
- [x] Implement src/hooks/useProjects.js
- [x] Implement src/hooks/useSkills.js

### Components
- [x] Navbar.jsx (sticky, blur backdrop, dark/light toggle)
- [x] Footer.jsx
- [x] Hero.jsx (avatar, bio, CTA buttons)
- [x] Projects.jsx + ProjectCard.jsx
- [x] Skills.jsx + SkillBadge.jsx
- [x] Contact.jsx (mailto + social icons)
- [x] SectionHeader.jsx + Loader.jsx

### Styling
- [x] CSS custom properties in index.css (dark + light theme tokens)
- [x] All section + component styles
- [x] Responsive breakpoints (mobile-first)
- [x] Dark / light mode toggle with localStorage persistence

### App Shell
- [x] index.html (theme init script, Google Fonts)
- [x] src/main.jsx
- [x] src/App.jsx (scroll-reveal hook wired)

### Docker
- [x] docker compose up --build — containers running
- [x] Site verified at http://localhost:8080
- [x] Public URL verified via http://localhost:4040 (ngrok)

### Polish
- [x] Scroll-reveal animations (reveal class applied to all key elements)
- [ ] Verify responsive layout on mobile widths
- [x] README.md with setup instructions

### Extras (added post-plan)
- [x] GitHub avatar set as profile photo
- [x] DW hexagon logo in navbar
- [x] Code-review subagent hook (PostToolUse → agent type)
- [x] Statusline showing git repo + branch

---

## Phase 2 — Node.js + Express Backend (future)
- [ ] Scaffold backend/ directory (Node + Express)
- [ ] Create /api/profile, /api/projects, /api/skills endpoints
- [ ] Update services/api.js to use fetch() instead of JSON imports
- [ ] Add backend service to docker-compose.yml
- [ ] Add Nginx reverse proxy rules for /api/* → backend:3001
- [ ] Implement /api/contact email endpoint (nodemailer)

## Phase 3 — Database + GitHub API (future)
- [ ] Add PostgreSQL service to docker-compose.yml
- [ ] Create DB schema (projects, skills tables) + seed script
- [ ] Integrate GitHub REST API for live repo data
- [ ] Add GitHub Actions workflow for CI/CD
- [ ] Implement caching layer (5-min TTL on GitHub API responses)
