
using System.ComponentModel.DataAnnotations;

namespace PerfumeApi.Models;

public class Order
{
    public int Id { get; set; }

    [Required]
    public string OrderNumber { get; set; } = string.Empty;

    [Required, StringLength(100)]
    public string CustomerName { get; set; } = string.Empty;

    [Required, StringLength(30)]
    public string Phone { get; set; } = string.Empty;

    [Required, StringLength(200)]
    public string DeliveryAddress { get; set; } = string.Empty;

    [StringLength(1000)]
    public string? Note { get; set; }

    public List<OrderItem> Items { get; set; } = new();

    public decimal Subtotal { get; set; }

    public decimal Total { get; set; }

    public string Status { get; set; } = "Pending";

    // Tracks whether stock has already been deducted.
    public bool StockDeducted { get; set; } = false;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime? UpdatedAt { get; set; }
}

public class OrderItem
{
    public string ProductType { get; set; } = string.Empty;

    public int? ProductId { get; set; }

    public string Name { get; set; } = string.Empty;

    public string Brand { get; set; } = string.Empty;

    public string? ImageUrl { get; set; }

    public int? SizeMl { get; set; }

    public decimal UnitPrice { get; set; }

    public int Quantity { get; set; }

    public decimal LineTotal { get; set; }

    public bool IsCustom { get; set; }

    public string? Gender { get; set; }

    public string? Personality { get; set; }

    public string? Intensity { get; set; }

    // Selected bottle for custom perfumes.
    public int? BottleId { get; set; }

    public string? BottleName { get; set; }

    // Selected fragrance notes.
    public List<CustomPerfumeNote> SelectedNotes { get; set; } = new();
}

public class CustomPerfumeNote
{
    public string Role { get; set; } = string.Empty;

    public string Name { get; set; } = string.Empty;
}
