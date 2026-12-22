using Microsoft.AspNetCore.Mvc;
using PerfumeApi.Data;
using PerfumeApi.Models;

namespace PerfumeApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PerfumesController : ControllerBase
{
    private readonly PerfumeRepository _repo;
    private readonly IConfiguration _config;

    public PerfumesController(
        PerfumeRepository repo,
        IConfiguration config)
    {
        _repo = repo;
        _config = config;
    }

    private bool IsAdmin() =>
        AdminAuth.IsAdmin(Request, _config);

    private static bool HasDuplicateSizes(Perfume perfume) =>
        perfume.Sizes != null &&
        perfume.Sizes.GroupBy(s => s.SizeMl).Any(g => g.Count() > 1);

    private static ActionResult DuplicateSizesError() =>
        new BadRequestObjectResult(new
        {
            errors = new
            {
                Sizes = new[]
                {
                    "Each bottle size can only be added once."
                }
            }
        });

    [HttpGet]
    public ActionResult<IEnumerable<Perfume>> GetAll()
    {
        return Ok(_repo.GetAll());
    }

    [HttpGet("{id:int}")]
    public ActionResult<Perfume> GetById(int id)
    {
        var perfume = _repo.GetById(id);

        return perfume is null ? NotFound() : Ok(perfume);
    }

    [HttpPost]
    public ActionResult<Perfume> Create(Perfume perfume)
    {
        if (!IsAdmin())
            return Unauthorized();

        if (HasDuplicateSizes(perfume))
            return DuplicateSizesError();

        var created = _repo.Add(perfume);

        return CreatedAtAction(
            nameof(GetById),
            new { id = created.Id },
            created
        );
    }

    [HttpPut("{id:int}")]
    public IActionResult Update(int id, Perfume perfume)
    {
        if (!IsAdmin())
            return Unauthorized();

        if (HasDuplicateSizes(perfume))
            return DuplicateSizesError();

        return _repo.Update(id, perfume)
            ? NoContent()
            : NotFound();
    }

    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        if (!IsAdmin())
            return Unauthorized();

        return _repo.Delete(id)
            ? NoContent()
            : NotFound();
    }
}