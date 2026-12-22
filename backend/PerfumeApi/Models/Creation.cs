using System.ComponentModel.DataAnnotations;

namespace PerfumeApi.Models;

public class Creation
{
    public int Id { get; set; }

    [Required]
    [StringLength(100)]
    public string Name { get; set; } = string.Empty;

    [StringLength(1000)]
    public string? Description { get; set; }

    public List<string> ImageUrls { get; set; } = new();
}