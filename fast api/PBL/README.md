# Student API - FastAPI

**Name:** Abhi Kumar Agrawal
**SAP ID:** 590014564

PBL for Backend Development, Unit 4: *From Docker to Production — Containerizing a FastAPI App, Pushing to Docker Hub, and Monitoring & Scaling*.

## Routes

| Method | Path | Response |
|--------|------|----------|
| GET | `/` | `{"application": "Student API", "framework": "FastAPI", "status": "running", "sapid": "590014564", "location": "Dehradun"}` |
| GET | `/health` | `{"status": "healthy"}` |
| GET | `/students` | list of students |

## Run with Docker

```bash
docker build -t <your_docker_username>/fastapi-app:v0.1 .
docker run --rm -p 8000:8000 <your_docker_username>/fastapi-app:v0.1
curl http://localhost:8000/health
```

## Run with docker compose

```bash
docker compose up --build
```

## Automation tests

```bash
pip install -r requirements.txt pytest httpx2
python -m pytest automationTesting.py -v
```

## GitHub Actions

`.github/workflows/ActionsYaml.yaml` runs on every push to `main`: it runs `automationTesting.py`, then logs in to Docker Hub, builds the image and pushes it.

Repository secrets needed: `DOCKERTOKEN`, `DOCKERUSERNAME`.

## Load balancing (Part 7)

```bash
docker run -d --name fastapi-1 -p 8001:8000 <your_docker_username>/fastapi-app:v0.1
docker run -d --name fastapi-2 -p 8002:8000 <your_docker_username>/fastapi-app:v0.1
docker run -d --name student-lb -p 8080:8080 -v "$(pwd)/nginx.conf:/etc/nginx/nginx.conf:ro" nginx:alpine
curl http://localhost:8080/health
```
