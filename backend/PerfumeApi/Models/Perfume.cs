using System.ComponentModel.DataAnnotations;

namespace PerfumeApi.Models;

public class PerfumeSize
{
    [Range(1, 2000)]
    public int SizeMl { get; set; }

    [Range(0.01, 100000)]
    public decimal Price { get; set; }

    [Range(0, 100000)]
    public int Stock { get; set; }
}

public class Perfume
{
    public int Id { get; set; }

    [Required, StringLength(80)]
    public string Name { get; set; } = string.Empty;

    [Required, StringLength(80)]
    public string Brand { get; set; } = string.Empty;

    [StringLength(300)]
    public string? Description { get; set; }

    [StringLength(500)]
    public string? ImageUrl { get; set; }

    [Required]
    [RegularExpression(
        "^(Men|Women|Unisex|Musk)$",
        ErrorMessage = "Category must be Men, Women, Unisex, or Musk."
    )]
    public string Gender { get; set; } = "Unisex";

    // Selected by the admin as the best perfume in store.
    public bool IsBestInStore { get; set; } = false;

    // True when this is an original/authentic branded perfume.
    public bool IsOriginal { get; set; } = false;

    [MinLength(1)]
    public List<PerfumeSize> Sizes { get; set; } = new();
}