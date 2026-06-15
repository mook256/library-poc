using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Backend.Models;

[Table("service_requests")]
public class ServiceRequest
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("request_number")]
    [MaxLength(20)]
    public string RequestNumber { get; set; } = string.Empty;

    [Column("title")]
    [MaxLength(255)]
    public string Title { get; set; } = string.Empty;

    [Column("type")]
    [MaxLength(50)]
    public string Type { get; set; } = string.Empty;

    [Column("sender_name")]
    [MaxLength(255)]
    public string SenderName { get; set; } = string.Empty;

    [Column("sender_email")]
    [MaxLength(255)]
    public string SenderEmail { get; set; } = string.Empty;

    [Column("details", TypeName = "text")]
    public string Details { get; set; } = string.Empty;

    [Column("created_at")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    [Column("updated_at")]
    public DateTime? UpdatedAt { get; set; }

    [Column("is_deleted")]
    public bool IsDeleted { get; set; } = false;

    [Column("deleted_at")]
    public DateTime? DeletedAt { get; set; }
}
