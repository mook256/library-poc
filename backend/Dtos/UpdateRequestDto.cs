using System.ComponentModel.DataAnnotations;

namespace Backend.Dtos;

public class UpdateRequestDto
{
    [Required(ErrorMessage = "กรุณากรอกหัวข้อ")]
    [MaxLength(255)]
    public string Title { get; set; } = string.Empty;

    [Required(ErrorMessage = "กรุณาเลือกประเภท")]
    public string Type { get; set; } = string.Empty;

    [Required(ErrorMessage = "กรุณากรอกชื่อผู้ส่ง")]
    [MaxLength(255)]
    public string SenderName { get; set; } = string.Empty;

    [Required(ErrorMessage = "กรุณากรอกอีเมล")]
    [EmailAddress(ErrorMessage = "รูปแบบอีเมลไม่ถูกต้อง")]
    [MaxLength(255)]
    public string SenderEmail { get; set; } = string.Empty;

    [Required(ErrorMessage = "กรุณากรอกรายละเอียด")]
    public string Details { get; set; } = string.Empty;
}
