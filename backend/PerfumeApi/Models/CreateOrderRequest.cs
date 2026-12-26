
using System.ComponentModel.DataAnnotations;

namespace PerfumeApi.Models;

public class CreateOrderRequest
{
    [Required, StringLength(100)]
    public string CustomerName { get; set; } = string.Empty;

    [Required, Phone, StringLength(30)]
    public string Phone { get; set; } = string.Empty;

    [Required, StringLength(200)]
    public string DeliveryAddress { get; set; } = string.Empty;

    [StringLength(1000)]
    public string? Note { get; set; }

    [Required, MinLength(1)]
    public List<CreateOrderItemRequest> Items { get; set; } = new();
}

public class CreateOrderItemRequest
{
    public string ProductType { get; set; } = string.Empty;

    public int? ProductId { get; set; }

    public int? SizeMl { get; set; }

    [Range(1, 100)]
    public int Quantity { get; set; }

    public bool IsCustom { get; set; }

    public string? Name { get; set; }

    public string? Gender { get; set; }

    public string? Personality { get; set; }

    public string? Intensity { get; set; }

    public int? BottleId { get; set; }

    public List<CustomPerfumeNote> SelectedNotes { get; set; } = new();
}
