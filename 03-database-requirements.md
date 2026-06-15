# 03 — Database Requirements (PostgreSQL)

> ไฟล์นี้อธิบายการออกแบบฐานข้อมูล (20 คะแนน)
> Backend (EF Core) จะสร้างตารางนี้ให้อัตโนมัติผ่าน Migration — ไฟล์นี้ใช้เป็น "พิมพ์เขียว" ให้ Claude Code ออกแบบให้ตรง

---

## 1. ข้อมูลการเชื่อมต่อ (ใช้ตอนรันบน Docker)

| ค่า | รายละเอียด |
|-----|-----------|
| Image | `postgres:16` |
| Host (ภายใน docker) | `db` |
| Port | `5432` |
| Database | `library_poc` |
| Username | `postgres` |
| Password | `postgres` |

> หมายเหตุ: นี่เป็นค่าสำหรับสอบ/พัฒนา — งานจริงควรใช้รหัสผ่านที่ปลอดภัยและเก็บใน secret

---

## 2. ตาราง `service_requests`

| Column | Type | Constraint |
|--------|------|-----------|
| `id` | `SERIAL` / `INTEGER` | PRIMARY KEY, auto increment |
| `request_number` | `VARCHAR(20)` | NOT NULL, UNIQUE — เช่น `REQ-2025-0001` |
| `title` | `VARCHAR(255)` | NOT NULL |
| `type` | `VARCHAR(50)` | NOT NULL — เก็บ code (`find_fulltext` / `ithenticate` / `book_delivery`) |
| `sender_name` | `VARCHAR(255)` | NOT NULL |
| `sender_email` | `VARCHAR(255)` | NOT NULL |
| `details` | `TEXT` | NOT NULL |
| `created_at` | `TIMESTAMP` | NOT NULL, default = now() |
| `updated_at` | `TIMESTAMP` | NULL |
| `is_deleted` | `BOOLEAN` | NOT NULL, default = false |
| `deleted_at` | `TIMESTAMP` | NULL |

---

## 3. หลักการสำคัญ

1. **Soft Delete** — เวลาลบ ห้ามลบแถวจริง แต่ตั้ง `is_deleted = true` + บันทึก `deleted_at`
   - การ query รายการ จะ filter `WHERE is_deleted = false` เสมอ
2. **Index** — ทำ index ที่ `is_deleted` และ `created_at` เพื่อให้ query รายการ + แบ่งหน้าเร็ว
3. **ความสม่ำเสมอของเวลา** — เก็บเวลาเป็น UTC ใน database, ค่อยแปลงเป็นเวลาไทยตอนแสดงผลที่ Frontend

---

## 4. Seed Data (ข้อมูลตัวอย่าง)

ใส่ตัวอย่างประมาณ **15–20 แถว** เพื่อให้:
- เห็นตารางมีข้อมูลจริงตอน demo
- ทดสอบ pagination (10/หน้า) ได้ว่ามีหน้า 2

ให้กระจายประเภทให้ครบทั้ง 3 แบบ และใช้ชื่อ/อีเมลที่ดูสมจริง (เช่น `somchai@psu.ac.th`)

---

## 5. ข้อมูลที่เก็บถาวร (Persistence)

- ผูก **volume** ใน docker-compose ให้ข้อมูล database ไม่หายเมื่อปิด container
  - เช่น `pgdata:/var/lib/postgresql/data`
