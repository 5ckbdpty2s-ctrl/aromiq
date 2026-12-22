using System.ComponentModel.DataAnnotations;

namespace PerfumeApi.Models;

public class Bottle
{
    public int Id { get; set; }

    [Required, StringLength(80)]
    public string Name { get; set; } = string.Empty;

    [Required, StringLength(500)]
    public string ImageUrl { get; set; } = string.Empty;

    [Range(0, 100000)]
    public decimal ExtraPrice { get; set; } = 0;
}