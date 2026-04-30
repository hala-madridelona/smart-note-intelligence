# 🛠️ Local Development

## 1) Pre-requisites

* Docker
* Docker Compose
* Node.js (optional, only if running outside Docker)

---

## 2) Environment Variables

Create a `.env` file in the project root:

```
NEO4J_URI=bolt://neo4j:7687
NEO4J_USER=<your-user>
NEO4J_PASSWORD=<your-password>
```
---

## 3) Run

Start the full stack:

```
docker compose up --build
```

Access Neo4j browser:

```
http://localhost:7474
```

---
