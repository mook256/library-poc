# 01 — Backend Requirements (C# / ASP.NET Core)

> ไฟล์นี้ใช้สั่งให้ Claude Code สร้าง **Backend API** ด้วยภาษา C#
> เป้าหมาย: สร้าง RESTful API ที่เชื่อมกับ PostgreSQL ให้ Frontend เรียกใช้

---

## 1. Tech Stack

- **.NET 8** (ASP.NET Core Web API)
- **Entity Framework Core 8** (ORM)
- **Npgsql.EntityFrameworkCore.PostgreSQL** (ตัวเชื่อม PostgreSQL)
- **Swagger / OpenAPI** (เอกสาร API + ทดสอบ API)
- เปิด **CORS** ให้ Frontend เรียกได้

---

## 2. โครงสร้างโฟลเดอร์ที่ต้องการ

```
backend/
├── Controllers/
│   └── RequestsController.cs
├── Models/
│   └── ServiceRequest.cs
├── Dtos/
│   ├── CreateRequestDto.cs
│   ├── UpdateRequestDto.cs
│   └── RequestListResponseDto.cs
├── Data/
│   └── AppDbContext.cs
├── Program.cs
├── appsettings.json
├── backend.csproj
└── Dockerfile
```

---

## 3. Data Model — `ServiceRequest`

> หมายเหตุ: ตั้งชื่อ class ว่า `ServiceRequest` (คำว่า `Request` ซ้ำกับของ .NET)

| Field | Type | กฎ |
|-------|------|-----|
| `Id` | int | Primary Key, auto increment |
| `RequestNumber` | string | สร้างอัตโนมัติ รูปแบบ `REQ-{ปี}-{เลข 4 หลัก}` เช่น `REQ-2025-0001`, ห้ามซ้ำ |
| `Title` | string | จำเป็น (หัวข้อ Request) |
| `Type` | string | จำเป็น (ประเภท — ดูข้อ 4) |
| `SenderName` | string | จำเป็น (ชื่อผู้ส่ง) |
| `SenderEmail` | string | จำเป็น + ต้องเป็นรูปแบบอีเมล |
| `Details` | string | จำเป็น (รายละเอียด) |
| `CreatedAt` | DateTime (UTC) | วันที่สร้าง ตั้งอัตโนมัติ |
| `UpdatedAt` | DateTime? | วันที่แก้ไขล่าสุด (null ถ้ายังไม่เคยแก้) |
| `IsDeleted` | bool | default = false (สำหรับ Soft Delete) |
| `DeletedAt` | DateTime? | วันที่ลบ (null ถ้ายังไม่ลบ) |

---

## 4. ประเภท Request (Type) — เลือกได้ 3 ค่าเท่านั้น

เก็บใน database เป็น code แต่มี label ภาษาไทยกำกับ:

| Code (เก็บใน DB) | Label (แสดงผล) |
|------------------|----------------|
| `find_fulltext` | บริการ Find Fulltext 4U |
| `ithenticate` | บริการตรวจการคัดลอกผลงาน (iThenticate) |
| `book_delivery` | บริการนำส่งหนังสือ (Book Delivery) |

> Backend ต้อง validate ว่า `Type` ที่ส่งมาเป็น 1 ใน 3 ค่านี้เท่านั้น

---

## 5. API Endpoints (RESTful)

ทุก endpoint ขึ้นต้นด้วย `/api/requests`

### 5.1 ดึงรายการ (แบ่งหน้า)
```
GET /api/requests?page=1&pageSize=10
```
- คืนเฉพาะรายการที่ **ยังไม่ถูกลบ** (`IsDeleted = false`)
- เรียงจากใหม่ไปเก่า (`CreatedAt` มากสุดก่อน)
- ค่า default: `page=1`, `pageSize=10`
- Response รูปแบบ:
```json
{
  "items": [ { ...ServiceRequest... } ],
  "page": 1,
  "pageSize": 10,
  "totalItems": 35,
  "totalPages": 4
}
```

### 5.2 ดึงรายการเดียว (สำหรับหน้าแก้ไข)
```
GET /api/requests/{id}
```
- ถ้าไม่เจอ หรือถูกลบแล้ว → คืน `404 Not Found`

### 5.3 เพิ่มรายการใหม่
```
POST /api/requests
Body: CreateRequestDto { title, type, senderName, senderEmail, details }
```
- Validate ทุก field (ดูข้อ 6)
- สร้าง `RequestNumber` อัตโนมัติ
- ตั้ง `CreatedAt` = เวลาปัจจุบัน
- สำเร็จ → คืน `201 Created` พร้อมข้อมูลที่สร้าง

### 5.4 แก้ไขรายการ
```
PUT /api/requests/{id}
Body: UpdateRequestDto { title, type, senderName, senderEmail, details }
```
- Validate เหมือนตอนเพิ่ม
- อัปเดต `UpdatedAt` = เวลาปัจจุบัน
- ถ้าไม่เจอ → `404`
- สำเร็จ → คืน `200 OK` พร้อมข้อมูลใหม่

### 5.5 ลบรายการ (Soft Delete)
```
DELETE /api/requests/{id}
```
- **ห้ามลบจริงออกจาก database** — ให้ตั้ง `IsDeleted = true` และ `DeletedAt = เวลาปัจจุบัน`
- ถ้าไม่เจอ → `404`
- สำเร็จ → คืน `204 No Content`

---

## 6. การ Validate (ฝั่ง Server)

ใช้ Data Annotations หรือ validation logic:
- `Title`, `Type`, `SenderName`, `SenderEmail`, `Details` → **ห้ามว่าง** (Required)
- `SenderEmail` → ต้องเป็นรูปแบบอีเมลที่ถูกต้อง (`[EmailAddress]`)
- `Type` → ต้องเป็น 1 ใน 3 ค่า (`find_fulltext`, `ithenticate`, `book_delivery`)
- ถ้า validate ไม่ผ่าน → คืน `400 Bad Request` พร้อมข้อความบอกว่า field ไหนผิด

---

## 7. การเชื่อม Database

- อ่าน connection string จาก **Environment Variable** (ไม่ hardcode)
  - ตัวแปร: `ConnectionStrings__DefaultConnection`
  - ตัวอย่างค่า: `Host=db;Port=5432;Database=library_poc;Username=postgres;Password=postgres`
  - (ชื่อ host = `db` เพราะเป็นชื่อ service ใน docker-compose)
- ตอน start ให้รัน **EF Core Migration อัตโนมัติ** (`Database.Migrate()`) เพื่อสร้างตารางให้เอง
- ใส่ **Seed Data** ตัวอย่างประมาณ 15–20 รายการ เพื่อให้เห็นการแบ่งหน้าทำงาน

---

## 8. CORS

- เปิดให้ origin ของ Frontend เรียกได้ (`http://localhost:5173`)
- อนุญาต method: GET, POST, PUT, DELETE และ header ทั่วไป

---

## 9. การรัน

- API ต้องรันที่ port **8080**
- เปิด Swagger UI ที่ `/swagger` ดูได้ทุกโหมด
