using Backend.Data;
using Backend.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new() { Title = "Library Service Request API", Version = "v1" });
});

var connectionString = builder.Configuration.GetConnectionString("DefaultConnection")
    ?? "Host=localhost;Port=5432;Database=library_poc;Username=postgres;Password=postgres";

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(connectionString));

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://localhost:80", "http://frontend:5173")
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// Init DB: create schema + seed
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    var retries = 10;
    while (retries > 0)
    {
        try
        {
            db.Database.EnsureCreated();
            break;
        }
        catch (Exception ex)
        {
            retries--;
            Console.WriteLine($"DB not ready, retrying... ({retries} left): {ex.Message}");
            Thread.Sleep(3000);
        }
    }

    // Seed data if table is empty
    if (!db.ServiceRequests.Any())
    {
        var seed = new List<ServiceRequest>
        {
            new() { RequestNumber="REQ-2025-0001", Title="ขอ Full Text บทความวิจัย AI", Type="find_fulltext", SenderName="User1", SenderEmail="user1@example.com", Details="ต้องการบทความเรื่อง Machine Learning ในฐานข้อมูล Scopus ปี 2023", CreatedAt=new DateTime(2025,1,10,8,0,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0002", Title="ตรวจ iThenticate วิทยานิพนธ์", Type="ithenticate", SenderName="User2", SenderEmail="user2@example.com", Details="ขอตรวจการคัดลอกวิทยานิพนธ์ระดับปริญญาโท ฉบับสมบูรณ์", CreatedAt=new DateTime(2025,1,12,9,30,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0003", Title="นำส่งหนังสือ Engineering", Type="book_delivery", SenderName="User3", SenderEmail="user3@example.com", Details="ขอยืมหนังสือ Introduction to Algorithms ISBN 978-0262046305", CreatedAt=new DateTime(2025,1,15,10,0,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0004", Title="ขอ Full Text บทความ Chemistry", Type="find_fulltext", SenderName="User4", SenderEmail="user4@example.com", Details="ต้องการบทความจาก Journal of Chemistry ปี 2022-2023", CreatedAt=new DateTime(2025,2,3,8,15,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0005", Title="ตรวจ iThenticate บทความวิจัย", Type="ithenticate", SenderName="User5", SenderEmail="user5@example.com", Details="ขอตรวจบทความก่อนส่งวารสารนานาชาติ", CreatedAt=new DateTime(2025,2,10,14,0,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0006", Title="ส่งหนังสือ Medical", Type="book_delivery", SenderName="User6", SenderEmail="user6@example.com", Details="ขอ Harrison Principles of Internal Medicine 21st Ed.", CreatedAt=new DateTime(2025,2,20,11,0,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0007", Title="ขอ Full Text บทความ Physics", Type="find_fulltext", SenderName="User7", SenderEmail="user7@example.com", Details="ต้องการบทความจาก Physical Review Letters เรื่อง Quantum Computing", CreatedAt=new DateTime(2025,3,5,8,0,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0008", Title="ตรวจ iThenticate สารนิพนธ์", Type="ithenticate", SenderName="User8", SenderEmail="user8@example.com", Details="สารนิพนธ์ระดับปริญญาตรี คณะวิศวกรรมศาสตร์", CreatedAt=new DateTime(2025,3,12,13,0,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0009", Title="นำส่งหนังสือ Economics", Type="book_delivery", SenderName="User9", SenderEmail="user9@example.com", Details="ขอหนังสือ Principles of Economics โดย Mankiw", CreatedAt=new DateTime(2025,3,20,9,0,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0010", Title="ขอ Full Text งานวิจัย Biotech", Type="find_fulltext", SenderName="User10", SenderEmail="user10@example.com", Details="บทความจาก Nature Biotechnology เรื่อง CRISPR ปี 2024", CreatedAt=new DateTime(2025,4,1,10,0,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0011", Title="ตรวจ iThenticate รายงาน", Type="ithenticate", SenderName="User11", SenderEmail="user11@example.com", Details="รายงานวิจัยก่อนส่งอาจารย์ที่ปรึกษา", CreatedAt=new DateTime(2025,4,10,8,30,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0012", Title="ส่งหนังสือ Computer Science", Type="book_delivery", SenderName="User12", SenderEmail="user12@example.com", Details="Clean Code โดย Robert C. Martin", CreatedAt=new DateTime(2025,4,15,11,0,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0013", Title="ขอ Full Text บทความ Environment", Type="find_fulltext", SenderName="User13", SenderEmail="user13@example.com", Details="บทความเรื่อง Climate Change จาก Science Direct", CreatedAt=new DateTime(2025,5,2,9,0,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0014", Title="ตรวจ iThenticate ดุษฎีนิพนธ์", Type="ithenticate", SenderName="User14", SenderEmail="user14@example.com", Details="ดุษฎีนิพนธ์ฉบับสมบูรณ์ก่อนส่งบัณฑิตวิทยาลัย", CreatedAt=new DateTime(2025,5,10,14,0,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0015", Title="นำส่งหนังสือ Law", Type="book_delivery", SenderName="User15", SenderEmail="user15@example.com", Details="ประมวลกฎหมายแพ่งและพาณิชย์ ฉบับปรับปรุง", CreatedAt=new DateTime(2025,5,20,10,0,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0016", Title="ขอ Full Text บทความ Nursing", Type="find_fulltext", SenderName="User16", SenderEmail="user16@example.com", Details="บทความจาก Journal of Nursing Science", CreatedAt=new DateTime(2025,6,1,8,0,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0017", Title="ตรวจ iThenticate บทความ", Type="ithenticate", SenderName="User17", SenderEmail="user17@example.com", Details="บทความวิจัยเรื่อง AI in Healthcare", CreatedAt=new DateTime(2025,6,5,13,0,0,DateTimeKind.Utc) },
            new() { RequestNumber="REQ-2025-0018", Title="ส่งหนังสือ Management", Type="book_delivery", SenderName="User18", SenderEmail="user18@example.com", Details="Strategic Management โดย Fred R. David", CreatedAt=new DateTime(2025,6,10,9,0,0,DateTimeKind.Utc) },
        };
        db.ServiceRequests.AddRange(seed);
        db.SaveChanges();
        Console.WriteLine("Seed data inserted.");
    }
}

app.UseSwagger();
app.UseSwaggerUI(c => c.SwaggerEndpoint("/swagger/v1/swagger.json", "Library API v1"));

app.UseCors("AllowFrontend");
app.UseAuthorization();
app.MapControllers();

app.Run();
