using LiteDB;
using PerfumeApi.Models;

namespace PerfumeApi.Data;

public class PerfumeRepository : IDisposable
{
    private readonly LiteDatabase _db;
    private readonly ILiteCollection<Perfume> _perfumes;
    private readonly ILiteCollection<Bottle> _bottles;
    private readonly ILiteCollection<StoreProduct> _storeProducts;
    private readonly ILiteCollection<Creation> _creations;
    private readonly ILiteCollection<Order> _orders;

    private readonly object _orderLock = new();

    private const int MaxBestSellers = 3;

    public PerfumeRepository(string filePath)
    {
        _db = new LiteDatabase($"Filename={filePath}");

        _perfumes = _db.GetCollection<Perfume>("perfumes");
        _perfumes.EnsureIndex(p => p.Name);

        _bottles = _db.GetCollection<Bottle>("bottles");
        _bottles.EnsureIndex(b => b.Name);

        _storeProducts = _db.GetCollection<StoreProduct>("storeproducts");
        _storeProducts.EnsureIndex(p => p.Name);
        _storeProducts.EnsureIndex(p => p.Type);

        _creations = _db.GetCollection<Creation>("creations");
        _creations.EnsureIndex(c => c.Name);

        _orders = _db.GetCollection<Order>("orders");
        _orders.EnsureIndex(o => o.OrderNumber, unique: true);
        _orders.EnsureIndex(o => o.Status);
        _orders.EnsureIndex(o => o.CreatedAt);

        SeedIfEmpty();
    }

    // =====================================================
    // NORMALIZATION
    // =====================================================

    private static void NormalizeCategory(Perfume perfume)
    {
        if (string.IsNullOrWhiteSpace(perfume.Gender))
        {
            perfume.Gender = "Unisex";
        }
    }

    // =====================================================
    // PERFUME METHODS
    // =====================================================

    public List<Perfume> GetAll()
    {
        var list = _perfumes.FindAll()
            .OrderBy(p => p.Id)
            .ToList();

        foreach (var perfume in list)
        {
            NormalizeCategory(perfume);
            perfume.Sizes ??= new List<PerfumeSize>();

            perfume.Sizes.Sort(
                (a, b) => a.SizeMl.CompareTo(b.SizeMl)
            );
        }

        return list;
    }

    public Perfume? GetById(int id)
    {
        var perfume = _perfumes.FindById(id);

        if (perfume != null)
        {
            NormalizeCategory(perfume);
            perfume.Sizes ??= new List<PerfumeSize>();

            perfume.Sizes.Sort(
                (a, b) => a.SizeMl.CompareTo(b.SizeMl)
            );
        }

        return perfume;
    }

    private bool CanBeBestSeller(int? editingId = null)
    {
        int currentCount = _perfumes.FindAll()
            .Count(p =>
                p.IsBestInStore &&
                (!editingId.HasValue || p.Id != editingId.Value)
            );

        return currentCount < MaxBestSellers;
    }

    public bool CanSelectBestSeller(int? editingId = null)
    {
        return CanBeBestSeller(editingId);
    }

    public Perfume Add(Perfume perfume)
    {
        NormalizeCategory(perfume);

        if (perfume.IsBestInStore && !CanBeBestSeller())
        {
            throw new InvalidOperationException(
                "You can select a maximum of 3 Best Sellers."
            );
        }

        perfume.Id = 0;
        _perfumes.Insert(perfume);

        return perfume;
    }

    public bool Update(int id, Perfume updated)
    {
        var existing = _perfumes.FindById(id);

        if (existing is null)
        {
            return false;
        }

        if (updated.IsBestInStore && !CanBeBestSeller(id))
        {
            throw new InvalidOperationException(
                "You can select a maximum of 3 Best Sellers."
            );
        }

        updated.Id = id;
        NormalizeCategory(updated);

        return _perfumes.Update(updated);
    }

    public bool Delete(int id)
    {
        return _perfumes.Delete(id);
    }

    // =====================================================
    // BOTTLE METHODS
    // =====================================================

    public List<Bottle> GetAllBottles()
    {
        return _bottles.FindAll()
            .OrderBy(b => b.Id)
            .ToList();
    }

    public Bottle? GetBottleById(int id)
    {
        return _bottles.FindById(id);
    }

    public Bottle AddBottle(Bottle bottle)
    {
        bottle.Id = 0;
        _bottles.Insert(bottle);

        return bottle;
    }

    public bool UpdateBottle(int id, Bottle updated)
    {
        if (_bottles.FindById(id) is null)
        {
            return false;
        }

        updated.Id = id;

        return _bottles.Update(updated);
    }

    public bool DeleteBottle(int id)
    {
        return _bottles.Delete(id);
    }

    // =====================================================
    // STORE PRODUCT METHODS
    // =====================================================

    public List<StoreProduct> GetAllStoreProducts()
    {
        return _storeProducts.FindAll()
            .OrderBy(p => p.Id)
            .ToList();
    }

    public StoreProduct? GetStoreProductById(int id)
    {
        return _storeProducts.FindById(id);
    }

    public StoreProduct AddStoreProduct(StoreProduct product)
    {
        product.Id = 0;
        _storeProducts.Insert(product);

        return product;
    }

    public bool UpdateStoreProduct(int id, StoreProduct updated)
    {
        var existing = _storeProducts.FindById(id);

        if (existing is null)
        {
            return false;
        }

        updated.Id = id;

        return _storeProducts.Update(updated);
    }

    public bool DeleteStoreProduct(int id)
    {
        return _storeProducts.Delete(id);
    }

    // =====================================================
    // AROMIQ CREATIONS METHODS
    // =====================================================

    public List<Creation> GetAllCreations()
    {
        var creations = _creations.FindAll()
            .OrderByDescending(c => c.Id)
            .ToList();

        foreach (var creation in creations)
        {
            creation.ImageUrls ??= new List<string>();
        }

        return creations;
    }

    public Creation? GetCreationById(int id)
    {
        var creation = _creations.FindById(id);

        if (creation != null)
        {
            creation.ImageUrls ??= new List<string>();
        }

        return creation;
    }

    public Creation AddCreation(Creation creation)
    {
        creation.Id = 0;
        creation.ImageUrls ??= new List<string>();

        _creations.Insert(creation);

        return creation;
    }

    public bool UpdateCreation(int id, Creation updated)
    {
        var existing = _creations.FindById(id);

        if (existing is null)
        {
            return false;
        }

        updated.Id = id;
        updated.ImageUrls ??= new List<string>();

        return _creations.Update(updated);
    }

    public bool DeleteCreation(int id)
    {
        return _creations.Delete(id);
    }

    // =====================================================
    // ORDER METHODS
    // =====================================================

    public List<Order> GetAllOrders()
    {
        return _orders.FindAll()
            .OrderByDescending(o => o.CreatedAt)
            .ToList();
    }

    public Order? GetOrderById(int id)
    {
        return _orders.FindById(id);
    }

    // =====================================================
    // DELETE PENDING OR CANCELLED ORDER
    // =====================================================

    public bool DeleteOrder(int id)
    {
        lock (_orderLock)
        {
            var order = _orders.FindById(id);

            if (order == null)
            {
                return false;
            }

            if (order.Status != "Pending" &&
                order.Status != "Cancelled")
            {
                throw new InvalidOperationException(
                    "Only pending or cancelled orders can be deleted."
                );
            }

            if (order.StockDeducted)
            {
                throw new InvalidOperationException(
                    "This order still has deducted stock. Cancel it properly before deleting."
                );
            }

            return _orders.Delete(id);
        }
    }

    // =====================================================
    // CREATE ORDER
    // =====================================================

    public Order CreateOrder(CreateOrderRequest request)
    {
        lock (_orderLock)
        {
            if (request.Items == null || request.Items.Count == 0)
            {
                throw new InvalidOperationException(
                    "Your cart is empty."
                );
            }

            var order = new Order
            {
                OrderNumber = GenerateOrderNumber(),
                CustomerName = request.CustomerName.Trim(),
                Phone = request.Phone.Trim(),
                DeliveryAddress = request.DeliveryAddress.Trim(),
                Note = request.Note?.Trim(),
                Status = "Pending",
                CreatedAt = DateTime.UtcNow,
                Items = new List<OrderItem>()
            };

            decimal subtotal = 0;

            foreach (var requestedItem in request.Items)
            {
                if (requestedItem.Quantity < 1 ||
                    requestedItem.Quantity > 100)
                {
                    throw new InvalidOperationException(
                        "Invalid product quantity."
                    );
                }

                OrderItem item;

                if (requestedItem.IsCustom)
                {
                    item = BuildCustomOrderItem(requestedItem);
                }
                else if (requestedItem.ProductType == "Perfume")
                {
                    item = BuildPerfumeOrderItem(requestedItem);
                }
                else
                {
                    item = BuildStoreProductOrderItem(requestedItem);
                }

                item.Quantity = requestedItem.Quantity;
                item.LineTotal = item.UnitPrice * item.Quantity;

                subtotal += item.LineTotal;

                order.Items.Add(item);
            }

            order.Subtotal = subtotal;
            order.Total = subtotal;

            _orders.Insert(order);

            return order;
        }
    }

    // =====================================================
    // CUSTOM PERFUME ORDER
    // =====================================================

    private OrderItem BuildCustomOrderItem(
        CreateOrderItemRequest request)
    {
        if (request.BottleId == null)
        {
            throw new InvalidOperationException(
                "Please select a bottle for your custom perfume."
            );
        }

        var bottle = _bottles.FindById(request.BottleId.Value);

        if (bottle == null)
        {
            throw new InvalidOperationException(
                "The selected bottle is no longer available."
            );
        }

        if (request.SizeMl != 50 && request.SizeMl != 100)
        {
            throw new InvalidOperationException(
                "Invalid custom perfume size."
            );
        }

        if (string.IsNullOrWhiteSpace(request.Name))
        {
            throw new InvalidOperationException(
                "Custom perfume name is required."
            );
        }

        var notes = request.SelectedNotes ?? new List<CustomPerfumeNote>();

        if (notes.Count(n => n.Role == "Top") != 1 ||
            notes.Count(n => n.Role == "Middle") != 3 ||
            notes.Count(n => n.Role == "Base") != 2 ||
            notes.Any(n =>
                string.IsNullOrWhiteSpace(n.Name) ||
                n.Name.Length > 80 ||
                !new[] { "Top", "Middle", "Base" }.Contains(n.Role)))
        {
            throw new InvalidOperationException(
                "Your custom perfume notes are incomplete or invalid."
            );
        }

        decimal price = request.SizeMl == 50 ? 20m : 35m;

        return new OrderItem
        {
            ProductType = "CustomPerfume",
            ProductId = null,
            Name = request.Name.Trim(),
            Brand = "AROMIQ PERFUMES",
            SizeMl = request.SizeMl,
            UnitPrice = price,
            IsCustom = true,

            BottleId = bottle.Id,
            BottleName = bottle.Name,

            Gender = request.Gender,
            Personality = request.Personality,
            Intensity = request.Intensity,

            SelectedNotes = notes
                .Select(n => new CustomPerfumeNote
                {
                    Role = n.Role,
                    Name = n.Name
                })
                .ToList()
        };
    }

    // =====================================================
    // REGULAR PERFUME ORDER
    // =====================================================

    private OrderItem BuildPerfumeOrderItem(
        CreateOrderItemRequest request)
    {
        if (request.ProductId == null ||
            request.SizeMl == null)
        {
            throw new InvalidOperationException(
                "Invalid perfume selection."
            );
        }

        var perfume = _perfumes.FindById(request.ProductId.Value);

        if (perfume == null)
        {
            throw new InvalidOperationException(
                "A perfume in your cart is no longer available."
            );
        }

        var size = perfume.Sizes?.FirstOrDefault(
            s => s.SizeMl == request.SizeMl.Value
        );

        if (size == null)
        {
            throw new InvalidOperationException(
                $"The {request.SizeMl}ml size of {perfume.Name} is unavailable."
            );
        }

        return new OrderItem
        {
            ProductType = "Perfume",
            ProductId = perfume.Id,
            Name = perfume.Name,
            Brand = perfume.Brand,
            ImageUrl = perfume.ImageUrl,
            SizeMl = size.SizeMl,
            UnitPrice = size.Price,
            IsCustom = false
        };
    }

    // =====================================================
    // STORE PRODUCT ORDER
    // =====================================================

    private OrderItem BuildStoreProductOrderItem(
        CreateOrderItemRequest request)
    {
        if (request.ProductId == null)
        {
            throw new InvalidOperationException(
                "Invalid store product selection."
            );
        }

        var product = _storeProducts.FindById(
            request.ProductId.Value
        );

        if (product == null)
        {
            throw new InvalidOperationException(
                "A store product in your cart is no longer available."
            );
        }

        if (request.ProductType != "StoreProduct" &&
            request.ProductType != product.Type)
        {
            throw new InvalidOperationException(
                "Invalid store product type."
            );
        }

        return new OrderItem
        {
            ProductType = product.Type,
            ProductId = product.Id,
            Name = product.Name,
            Brand = product.Brand,
            ImageUrl = product.ImageUrl,
            UnitPrice = product.Price,
            IsCustom = false
        };
    }

    private static string GenerateOrderNumber()
    {
        return $"AR-{DateTime.UtcNow:yyyyMMdd}-{Guid.NewGuid().ToString("N")[..6].ToUpperInvariant()}";
    }

    // =====================================================
    // ORDER STATUS & STOCK MANAGEMENT
    // =====================================================

    public bool UpdateOrderStatus(int id, string newStatus)
    {
        lock (_orderLock)
        {
            var order = _orders.FindById(id);

            if (order == null)
            {
                return false;
            }

            var allowedStatuses = new[]
            {
                "Pending",
                "Confirmed",
                "Processing",
                "Shipped",
                "Delivered",
                "Cancelled"
            };

            newStatus = newStatus?.Trim() ?? "";

            if (!allowedStatuses.Contains(newStatus))
            {
                throw new InvalidOperationException(
                    "Invalid order status."
                );
            }

            if (order.Status == "Cancelled")
            {
                throw new InvalidOperationException(
                    "A cancelled order cannot be changed."
                );
            }

            // Prevent skipping confirmation.
            if (order.Status == "Pending" &&
                newStatus != "Pending" &&
                newStatus != "Confirmed" &&
                newStatus != "Cancelled")
            {
                throw new InvalidOperationException(
                    "Please confirm the order before moving it to the next status."
                );
            }

            // Prevent moving backwards through the order process.
            var statusOrder = new[]
            {
                "Pending",
                "Confirmed",
                "Processing",
                "Shipped",
                "Delivered"
            };

            int currentIndex = Array.IndexOf(
                statusOrder,
                order.Status
            );

            int newIndex = Array.IndexOf(
                statusOrder,
                newStatus
            );

            if (newStatus != "Cancelled" &&
                newIndex < currentIndex)
            {
                throw new InvalidOperationException(
                    "You cannot move an order to an earlier status."
                );
            }

            // Perform stock changes and order update atomically.
            _db.BeginTrans();

            try
            {
                // Confirm order: deduct stock.
                if (order.Status == "Pending" &&
                    newStatus == "Confirmed")
                {
                    ChangeOrderStock(order, deduct: true);
                    order.StockDeducted = true;
                }

                // Cancel order: restore stock if it was deducted.
                else if (order.StockDeducted &&
                         newStatus == "Cancelled")
                {
                    ChangeOrderStock(order, deduct: false);
                    order.StockDeducted = false;
                }

                order.Status = newStatus;
                order.UpdatedAt = DateTime.UtcNow;

                if (!_orders.Update(order))
                {
                    throw new InvalidOperationException(
                        "Could not update the order."
                    );
                }

                _db.Commit();

                return true;
            }
            catch
            {
                _db.Rollback();
                throw;
            }
        }
    }

    // =====================================================
    // CHANGE STOCK
    // =====================================================

    private void ChangeOrderStock(Order order, bool deduct)
    {
        foreach (var item in order.Items)
        {
            if (item.IsCustom)
            {
                continue;
            }

            if (item.ProductId == null)
            {
                throw new InvalidOperationException(
                    "An order item has an invalid product ID."
                );
            }

            // REGULAR PERFUME STOCK
            if (item.ProductType == "Perfume")
            {
                var perfume = _perfumes.FindById(item.ProductId.Value);

                if (perfume == null)
                {
                    throw new InvalidOperationException(
                        $"Perfume '{item.Name}' no longer exists."
                    );
                }

                var size = perfume.Sizes?.FirstOrDefault(
                    s => s.SizeMl == item.SizeMl
                );

                if (size == null)
                {
                    throw new InvalidOperationException(
                        $"The {item.SizeMl}ml size of '{item.Name}' no longer exists."
                    );
                }

                if (deduct && size.Stock < item.Quantity)
                {
                    throw new InvalidOperationException(
                        $"Not enough stock for {item.Name} ({item.SizeMl}ml). Available: {size.Stock}."
                    );
                }

                size.Stock += deduct
                    ? -item.Quantity
                    : item.Quantity;

                _perfumes.Update(perfume);
            }
            // DEODORANT / PERFUME SPRAY STOCK
            else
            {
                var product = _storeProducts.FindById(
                    item.ProductId.Value
                );

                if (product == null)
                {
                    throw new InvalidOperationException(
                        $"Product '{item.Name}' no longer exists."
                    );
                }

                if (deduct && product.Stock < item.Quantity)
                {
                    throw new InvalidOperationException(
                        $"Not enough stock for {product.Name}. Available: {product.Stock}."
                    );
                }

                product.Stock += deduct
                    ? -item.Quantity
                    : item.Quantity;

                _storeProducts.Update(product);
            }
        }
    }

    // =====================================================
    // SEED DATA
    // =====================================================

    private void SeedIfEmpty()
    {
        var gucci = _perfumes.FindOne(
            p => p.Name == "gucci guilty"
        );

        if (gucci == null)
        {
            _perfumes.Insert(new Perfume
            {
                Name = "gucci guilty",
                Brand = "gucci",
                Description = "Dark rose, patchouli and black pepper.",
                ImageUrl = "/images/WhatsApp Image 2026-12-16 at 2.38.57 PM.jpeg",
                Gender = "Unisex",
                IsBestInStore = false,
                IsOriginal = false,

                Sizes = new()
                {
                    new PerfumeSize
                    {
                        SizeMl = 30,
                        Price = 3.5m,
                        Stock = 15
                    },
                    new PerfumeSize
                    {
                        SizeMl = 50,
                        Price = 5m,
                        Stock = 20
                    },
                    new PerfumeSize
                    {
                        SizeMl = 100,
                        Price = 10m,
                        Stock = 8
                    }
                }
            });
        }
    }

    // =====================================================
    // DISPOSE
    // =====================================================

    public void Dispose()
    {
        _db.Dispose();
    }
}