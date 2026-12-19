
using LiteDB;
using PerfumeApi.Models;

namespace PerfumeApi.Data;

public class PerfumeRepository : IDisposable
{
    private readonly LiteDatabase _db;
    private readonly ILiteCollection<Perfume> _perfumes;

    public PerfumeRepository(string filePath)
    {
        _db = new LiteDatabase($"Filename={filePath}");

        _perfumes = _db.GetCollection<Perfume>("perfumes");
        _perfumes.EnsureIndex(p => p.Name);

        SeedIfEmpty();
    }

    private static void NormalizeCategory(Perfume perfume)
    {
        if (string.IsNullOrWhiteSpace(perfume.Gender))
        {
            perfume.Gender = "Unisex";
        }
    }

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

    public Perfume Add(Perfume perfume)
    {
        perfume.Id = 0;

        NormalizeCategory(perfume);

        _perfumes.Insert(perfume);

        return perfume;
    }

    public bool Update(int id, Perfume updated)
    {
        if (_perfumes.FindById(id) is null)
        {
            return false;
        }

        updated.Id = id;

        NormalizeCategory(updated);

        return _perfumes.Update(updated);
    }

    public bool Delete(int id)
    {
        return _perfumes.Delete(id);
    }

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

    public void Dispose()
    {
        _db.Dispose();
    }
}
