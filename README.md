# KisanMind Monorepo - Production Railway Deployment Guide

This repository is structured as a clean microservice monorepo for the **OOSC 4.0 Hackathon** on **Railway**.

---

## 1. Microservice Topology & Railway Service Mapping

Deploy each directory as an independent service in your **Railway Project**:

| Service Name | Directory | Base Technology | Railway Port | Internal Private DNS URL | Health Check Route | Public Access |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`postgres-db`** | Railway Plugin | PostgreSQL 16 | `5432` | `postgres://...` | N/A | Private Only |
| **`api-gateway`** | `api-gateway` | Spring Cloud Gateway (Java 21) | `8080` | `http://api-gateway.railway.internal:8080` | `/actuator/health` | **Public Gateway** |
| **`user-service`** | `user-service` | Spring Data JPA / PostgreSQL | `8081` | `http://user-service.railway.internal:8081` | `/actuator/health` | Private Only |
| **`crop-service`** | `crop-service` | Spring Boot (Java 21) | `8082` | `http://crop-service.railway.internal:8082` | `/actuator/health` | Private Only |
| **`weather-service`**| `weather-service`| Spring Boot (Java 21) | `8083` | `http://weather-service.railway.internal:8083` | `/actuator/health` | Private Only |
| **`market-service`** | `market-service` | Spring Boot (Java 21) | `8084` | `http://market-service.railway.internal:8084` | `/actuator/health` | Private Only |
| **`assistant-service`**|`assistant-service`| Spring Boot (Java 21) | `8085` | `http://assistant-service.railway.internal:8085` | `/actuator/health` | Private Only |
| **`ai-ml-service`** | `ai-ml-service` | Python FastAPI (Python 3.11) | `9000` | `http://ai-ml-service.railway.internal:9000` | `/health` | Private Only |

---

## 2. Railway PostgreSQL Database Configuration (`user-service`)

When you add a PostgreSQL Database in Railway, Railway generates standard connection variables. Configure `user-service` using Railway's database environment variables:

```env
SPRING_DATASOURCE_URL=${DATABASE_URL}
SPRING_DATASOURCE_USERNAME=${PGUSER}
SPRING_DATASOURCE_PASSWORD=${PGPASSWORD}
```

*Or explicitly format the JDBC URL using Railway PostgreSQL variables:*

```env
SPRING_DATASOURCE_URL=jdbc:postgresql://${PGHOST}:${PGPORT}/${PGDATABASE}
SPRING_DATASOURCE_USERNAME=${PGUSER}
SPRING_DATASOURCE_PASSWORD=${PGPASSWORD}
```

---

## 3. Microservice Railway Environment Variables

### A. `api-gateway` (Exposed Publicly)
```env
PORT=8080
USER_SERVICE_URL=http://user-service.railway.internal:8081
CROP_SERVICE_URL=http://crop-service.railway.internal:8082
WEATHER_SERVICE_URL=http://weather-service.railway.internal:8083
MARKET_SERVICE_URL=http://market-service.railway.internal:8084
ASSISTANT_SERVICE_URL=http://assistant-service.railway.internal:8085
ALLOWED_ORIGINS=https://your-kisanmind-frontend.vercel.app
```

### B. `user-service` (Private)
```env
PORT=8081
SPRING_DATASOURCE_URL=jdbc:postgresql://${PGHOST}:${PGPORT}/${PGDATABASE}
SPRING_DATASOURCE_USERNAME=${PGUSER}
SPRING_DATASOURCE_PASSWORD=${PGPASSWORD}
```

### C. `crop-service` (Private)
```env
PORT=8082
AI_SERVICE_URL=http://ai-ml-service.railway.internal:9000
```

### D. `weather-service` (Private)
```env
PORT=8083
```

### E. `market-service` (Private)
```env
PORT=8084
```

### F. `assistant-service` (Private)
```env
PORT=8085
AI_SERVICE_URL=http://ai-ml-service.railway.internal:9000
```

### G. `ai-ml-service` (Private)
```env
PORT=9000
ALLOWED_ORIGINS=https://your-kisanmind-frontend.vercel.app
```

---

## 4. Frontend Vercel Environment Variable

Point your deployed React frontend (`Vite`) to the public Railway `api-gateway` domain:

```env
VITE_API_BASE_URL=https://api-gateway-production.up.railway.app/api
```

---

## 5. Local Execution Guide

1. Start Python AI Microservice:
   ```bash
   cd D:\kisan_backend\ai-ml-service
   python main.py
   ```

2. Start React Frontend:
   ```bash
   cd C:\Users\DELL\Downloads\KisanMind-Field-Edition-FIXED\KisanMind-FieldEdition
   npm run dev
   ```
