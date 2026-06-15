# 04 — Docker Requirements (Docker Compose)

> ไฟล์นี้ใช้สั่งให้ Claude Code ตั้งค่า Docker ให้รันทั้งระบบด้วยคำสั่งเดียว
> เป้าหมาย: `docker compose up --build` แล้วใช้งานได้ทันที

---

## 1. ภาพรวม — 3 services

| Service | คือ | Image / Build | Port (เครื่องเรา → container) |
|---------|-----|---------------|-------------------------------|
| `db` | PostgreSQL | `postgres:16` | 5432 → 5432 |
| `backend` | C# API | build จาก `./backend/Dockerfile` | 8080 → 8080 |
| `frontend` | React | build จาก `./frontend/Dockerfile` | 5173 → 5173 |

ลำดับการ start: `db` → `backend` → `frontend`
(ใช้ `depends_on` + healthcheck ให้ backend รอ db พร้อมก่อน)

---

## 2. ไฟล์ `docker-compose.yml` (วางที่ root ของโปรเจกต์)

ต้องมี:

```yaml
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_DB: library_poc
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      timeout: 5s
      retries: 5

  backend:
    build: ./backend
    environment:
      ConnectionStrings__DefaultConnection: "Host=db;Port=5432;Database=library_poc;Username=postgres;Password=postgres"
      ASPNETCORE_URLS: "http://+:8080"
    ports:
      - "8080:8080"
    depends_on:
      db:
        condition: service_healthy

  frontend:
    build: ./frontend
    environment:
      VITE_API_BASE_URL: "http://localhost:8080/api"
    ports:
      - "5173:5173"
    depends_on:
      - backend

volumes:
  pgdata:
```

> ปรับรายละเอียดได้ตามจริง แต่ขอให้ครบ 3 service และรันด้วยคำสั่งเดียวได้

---

## 3. `backend/Dockerfile`

- ใช้ multi-stage build:
  1. stage build: `mcr.microsoft.com/dotnet/sdk:8.0` → `dotnet publish`
  2. stage runtime: `mcr.microsoft.com/dotnet/aspnet:8.0` → รันไฟล์ที่ publish
- เปิด port 8080

---

## 4. `frontend/Dockerfile`

- ใช้ `node:20` (หรือใหม่กว่า)
- `npm install` → รัน Vite dev server โดยเปิด host ให้เข้าจากนอก container ได้
  - คำสั่งประมาณ: `npm run dev -- --host 0.0.0.0 --port 5173`
- (ถ้าอยากทำแบบ production จริง ใช้ build แล้ว serve ด้วย nginx ก็ได้ แต่สำหรับสอบ dev server พอ)

---

## 5. คำสั่งที่ผู้ใช้จะรัน

```bash
# รันทั้งระบบ (ครั้งแรกใส่ --build)
docker compose up --build

# หยุด
docker compose down

# หยุดและลบข้อมูล database ด้วย (เริ่มใหม่หมด)
docker compose down -v
```

---

## 6. เช็กว่าใช้ได้

หลังรัน เปิด:
- Frontend: http://localhost:5173
- Swagger (API): http://localhost:8080/swagger

ทั้งคู่ต้องเปิดได้ และ Frontend ต้องดึงข้อมูลจาก Backend ได้จริง (เห็นรายการในตาราง)
