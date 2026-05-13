---
id: "003"
title: ngrok as a Docker Compose Service
date: 2026-05-11
status: Accepted
---

## Context

The portfolio must be publicly accessible without a domain or cloud hosting. ngrok provides instant HTTPS tunnels. Installing it on the host requires manual updates and ties it to one machine.

## Decision

Run `ngrok/ngrok` as a second service in `docker-compose.yml` on the same Docker network as the frontend container.

## Reasons

- Zero host-level install for ngrok — `docker compose up` is the only command needed
- ngrok references the frontend by Docker DNS name (`frontend:80`), not localhost
- `depends_on: condition: service_healthy` prevents race conditions at startup
- The ngrok inspector at port 4040 provides URL retrieval without parsing logs

## Get the public URL after startup

```powershell
# Open the ngrok inspector in a browser:
start http://localhost:4040

# Or read from Docker logs:
docker logs portfolio_ngrok 2>&1 | Select-String "url="
```

## Consequences

- Requires a free ngrok account for the auth token (stored in `.env`, never committed)
- The public URL changes on each `docker compose down && up` on the free tier
- Upgrade to ngrok Static Domains for a permanent URL
