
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

    private const int MaxBestSellers = 3;

    public PerfumeRepository(string filePath)
    {
        _db = new LiteDatabase($"Filename={filePath}");

        // =========================
        // PERFUMES COLLECTION
        // =========================

        _perfumes = _db.GetCollection<Perfume>("perfumes");
        _perfumes.EnsureIndex(p => p.Name);

        // =========================
        // BOTTLES COLLECTION
        // =========================

        _bottles = _db.GetCollection<Bottle>("bottles");
        _bottles.EnsureIndex(b => b.Name);

        // =========================
        // DEODORANTS & PERFUME SPRAYS
        // =========================

        _storeProducts = _db.GetCollection<StoreProduct>("storeproducts");
        _storeProducts.EnsureIndex(p => p.Name);
        _storeProducts.EnsureIndex(p => p.Type);

        // =========================
        // AROMIQ CREATIONS
        // =========================

        _creations = _db.GetCollection<Creation>("creations");
        _creations.EnsureIndex(c => c.Name);

        // Seed existing perfume data if needed
        SeedIfEmpty();
    }

    private static void NormalizeCategory(Perfume perfume)
    {
        if (string.IsNullOrWhiteSpace(perfume.Gender))
        {
            perfume.Gender = "Unisex";
        }
    }

    // =========================
    // PERFUME METHODS
    // =========================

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

    // =========================
    // BOTTLE METHODS
    // =========================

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

    // =========================
    // DEODORANT & PERFUME SPRAY METHODS
    // =========================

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

    // =========================
    // AROMIQ CREATIONS METHODS
    // =========================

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

    // =========================
    // SEED DATA
    // =========================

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

    // =========================
    // DISPOSE
    // =========================

    public void Dispose()
    {
        _db.Dispose();
    }
}
