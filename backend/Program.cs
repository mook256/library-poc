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
        policy.WithOrigins("http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:80", "http://frontend:5173")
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
