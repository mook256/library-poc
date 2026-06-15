using Backend.Data;
using Backend.Dtos;
using Backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers;

[ApiController]
[Route("api/requests")]
public class RequestsController : ControllerBase
{
    private static readonly HashSet<string> ValidTypes = new() { "find_fulltext", "ithenticate", "book_delivery" };
    private readonly AppDbContext _db;

    public RequestsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<RequestListResponseDto>> GetList([FromQuery] int page = 1, [FromQuery] int pageSize = 10)
    {
        if (page < 1) page = 1;
        if (pageSize < 1) pageSize = 10;

        var query = _db.ServiceRequests
            .Where(r => !r.IsDeleted)
            .OrderByDescending(r => r.CreatedAt);

        var totalItems = await query.CountAsync();
        var totalPages = (int)Math.Ceiling(totalItems / (double)pageSize);

        var items = await query
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(r => new ServiceRequestDto
            {
                Id = r.Id,
                RequestNumber = r.RequestNumber,
                Title = r.Title,
                Type = r.Type,
                SenderName = r.SenderName,
                SenderEmail = r.SenderEmail,
                Details = r.Details,
                CreatedAt = r.CreatedAt,
                UpdatedAt = r.UpdatedAt
            })
            .ToListAsync();

        return Ok(new RequestListResponseDto
        {
            Items = items,
            Page = page,
            PageSize = pageSize,
            TotalItems = totalItems,
            TotalPages = totalPages
        });
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ServiceRequestDto>> GetById(int id)
    {
        var req = await _db.ServiceRequests
            .Where(r => r.Id == id && !r.IsDeleted)
            .Select(r => new ServiceRequestDto
            {
                Id = r.Id,
                RequestNumber = r.RequestNumber,
                Title = r.Title,
                Type = r.Type,
                SenderName = r.SenderName,
                SenderEmail = r.SenderEmail,
                Details = r.Details,
                CreatedAt = r.CreatedAt,
                UpdatedAt = r.UpdatedAt
            })
            .FirstOrDefaultAsync();

        if (req is null) return NotFound(new { message = "ไม่พบรายการที่ต้องการ" });
        return Ok(req);
    }

    [HttpPost]
    public async Task<ActionResult<ServiceRequestDto>> Create([FromBody] CreateRequestDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);
        if (!ValidTypes.Contains(dto.Type))
            return BadRequest(new { message = "ประเภทไม่ถูกต้อง" });

        var year = DateTime.UtcNow.Year;
        var count = await _db.ServiceRequests
            .Where(r => r.RequestNumber.StartsWith($"REQ-{year}-"))
            .CountAsync();
        var requestNumber = $"REQ-{year}-{(count + 1):D4}";

        var entity = new ServiceRequest
        {
            RequestNumber = requestNumber,
            Title = dto.Title,
            Type = dto.Type,
            SenderName = dto.SenderName,
            SenderEmail = dto.SenderEmail,
            Details = dto.Details,
            CreatedAt = DateTime.UtcNow
        };

        _db.ServiceRequests.Add(entity);
        await _db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = entity.Id }, ToDto(entity));
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<ServiceRequestDto>> Update(int id, [FromBody] UpdateRequestDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);
        if (!ValidTypes.Contains(dto.Type))
            return BadRequest(new { message = "ประเภทไม่ถูกต้อง" });

        var entity = await _db.ServiceRequests.FindAsync(id);
        if (entity is null || entity.IsDeleted) return NotFound(new { message = "ไม่พบรายการที่ต้องการ" });

        entity.Title = dto.Title;
        entity.Type = dto.Type;
        entity.SenderName = dto.SenderName;
        entity.SenderEmail = dto.SenderEmail;
        entity.Details = dto.Details;
        entity.UpdatedAt = DateTime.UtcNow;

        await _db.SaveChangesAsync();
        return Ok(ToDto(entity));
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var entity = await _db.ServiceRequests.FindAsync(id);
        if (entity is null || entity.IsDeleted) return NotFound(new { message = "ไม่พบรายการที่ต้องการ" });

        entity.IsDeleted = true;
        entity.DeletedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();

        return NoContent();
    }

    private static ServiceRequestDto ToDto(ServiceRequest r) => new()
    {
        Id = r.Id,
        RequestNumber = r.RequestNumber,
        Title = r.Title,
        Type = r.Type,
        SenderName = r.SenderName,
        SenderEmail = r.SenderEmail,
        Details = r.Details,
        CreatedAt = r.CreatedAt,
        UpdatedAt = r.UpdatedAt
    };
}
