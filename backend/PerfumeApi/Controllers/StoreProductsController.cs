
using Microsoft.AspNetCore.Mvc;
using PerfumeApi.Data;
using PerfumeApi.Models;

namespace PerfumeApi.Controllers;

[ApiController]
[Route("api/storeproducts")]
public class StoreProductsController : ControllerBase
{
    private readonly PerfumeRepository _repo;
    private readonly IConfiguration _config;

    public StoreProductsController(
        PerfumeRepository repo,
        IConfiguration config)
    {
        _repo = repo;
        _config = config;
    }

    private bool IsAdmin() =>
        AdminAuth.IsAdmin(Request, _config);

    [HttpGet]
    public ActionResult<IEnumerable<StoreProduct>> GetAll(
        [FromQuery] string? type = null)
    {
        var products = _repo.GetAllStoreProducts();

        if (!string.IsNullOrWhiteSpace(type))
        {
            products = products
                .Where(p => p.Type.Equals(
                    type,
                    StringComparison.OrdinalIgnoreCase))
                .ToList();
        }

        return Ok(products);
    }

    [HttpGet("{id:int}")]
    public ActionResult<StoreProduct> GetById(int id)
    {
        var product = _repo.GetStoreProductById(id);

        return product is null ? NotFound() : Ok(product);
    }

    [HttpPost]
    public ActionResult<StoreProduct> Create(StoreProduct product)
    {
        if (!IsAdmin())
            return Unauthorized();

        var created = _repo.AddStoreProduct(product);

        return CreatedAtAction(
            nameof(GetById),
            new { id = created.Id },
            created
        );
    }

    [HttpPut("{id:int}")]
    public IActionResult Update(int id, StoreProduct product)
    {
        if (!IsAdmin())
            return Unauthorized();

        return _repo.UpdateStoreProduct(id, product)
            ? NoContent()
            : NotFound();
    }

    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        if (!IsAdmin())
            return Unauthorized();

        return _repo.DeleteStoreProduct(id)
            ? NoContent()
            : NotFound();
    }
}
