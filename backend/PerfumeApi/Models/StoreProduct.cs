
using System.ComponentModel.DataAnnotations;

namespace PerfumeApi.Models;

public class StoreProduct
{
    public int Id { get; set; }

    [Required]
    [StringLength(80)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [StringLength(80)]
    public string Brand { get; set; } = string.Empty;

    [StringLength(300)]
    public string? Description { get; set; }

    [StringLength(500)]
    public string? ImageUrl { get; set; }

    [Required]
    [RegularExpression(
        "^(Deodorant|PerfumeSpray)$",
        ErrorMessage = "Type must be Deodorant or PerfumeSpray."
    )]
    public string Type { get; set; } = "Deodorant";

    [Range(0.01, 100000)]
    public decimal Price { get; set; }

    [Range(0, 100000)]
    public int Stock { get; set; }
}
