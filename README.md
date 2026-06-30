# AI Startup Validator — Polyglot Microservice

A full-stack startup idea validator using:
- **Week 1** — Python FastAPI + Claude AI (AI microservice)
- **Week 2** — Java Spring Boot + MySQL (gateway + persistence)
- **Week 3** — React frontend (UI with charts)
- **Week 4** — Docker Compose (full integration)

---

## Architecture

```
React (3000) → Spring Boot (8080) → FastAPI (8000) → Claude API
                     ↓
                  MySQL (3306)
```

---

## Week-by-Week Next Steps

### ✅ Week 1 — FastAPI AI Microservice

**Goal:** Get `/validate-idea` endpoint working with Claude.

```bash
cd week1-fastapi
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env
# Edit .env → paste your ANTHROPIC_API_KEY

uvicorn app.main:app --reload --port 8000
```

Test it:
```bash
curl -X POST http://localhost:8000/api/v1/validate-idea \
  -H "Content-Type: application/json" \
  -d '{"idea": "An AI tutor for rural students in AP", "sector": "EdTech"}'
```

Open Swagger docs: http://localhost:8000/docs

**What to learn this week:** FastAPI routing, Pydantic models, environment variables, calling external APIs.

---

### ✅ Week 2 — Spring Boot + MySQL

**Goal:** Save every validation to MySQL and expose history endpoints.

Prerequisites:
- Install Java 17+ and Maven
- Install MySQL and run `schema.sql`

```bash
cd week2-springboot
# Edit src/main/resources/application.properties → set your MySQL password

mvn spring-boot:run
```

Endpoints:
- `POST /api/v1/validate` — calls FastAPI + saves to DB
- `GET  /api/v1/history` — last 10 validations
- `GET  /api/v1/history/sector/FinTech` — filtered by sector

**What to learn this week:** Spring Boot REST, JPA/Hibernate, RestTemplate, MySQL, CORS.

---

### ✅ Week 3 — React Frontend

**Goal:** Build the UI with charts that calls Spring Boot.

```bash
cd week3-react
npm install
npm start
```

Open: http://localhost:3000

The `"proxy": "http://localhost:8080"` in package.json routes `/api` calls to Spring Boot automatically.

**What to learn this week:** React hooks (useState, useEffect), Axios, Chart.js with react-chartjs-2, component composition.

---

### ✅ Week 4 — Docker Compose (Full Integration)

**Goal:** Run all 4 services with one command.

```bash
cd week4-deployment
cp ../.env.example .env
# Add your ANTHROPIC_API_KEY to .env

docker compose up --build
```

Open: http://localhost:3000

**What to learn this week:** Docker, multi-service orchestration, environment variables in containers, healthchecks.

---

## Resume Bullet Points (fill in after completing)

```
• Built polyglot microservice app: Python FastAPI (AI layer) + Java Spring Boot
  (REST gateway) + React (frontend) + MySQL — deployed via Docker Compose
• Integrated Claude API to generate startup viability scores, risk breakdowns,
  and 5-year growth forecasts for user-submitted ideas
• Designed REST API contract enabling clean Python–Java interoperability
  with JSON schema validation via Pydantic
```

---

## Project Structure

```
ai-startup-validator/
├── week1-fastapi/          # Python AI microservice
│   ├── app/
│   │   ├── main.py
│   │   ├── routers/validate.py
│   │   ├── models/schemas.py
│   │   └── services/claude_service.py
│   ├── requirements.txt
│   └── Dockerfile
├── week2-springboot/       # Java gateway + MySQL
│   ├── src/main/java/com/startupvalidator/
│   │   ├── controller/
│   │   ├── model/
│   │   ├── repository/
│   │   └── service/
│   ├── schema.sql
│   └── pom.xml
├── week3-react/            # React UI
│   ├── src/
│   │   ├── pages/ValidatorPage.jsx
│   │   ├── components/ResultsDashboard.jsx
│   │   └── services/api.js
│   └── package.json
├── week4-deployment/
│   └── docker-compose.yml
└── .gitignore
```
