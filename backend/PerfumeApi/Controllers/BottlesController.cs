using Microsoft.AspNetCore.Mvc;
using PerfumeApi.Data;
using PerfumeApi.Models;

namespace PerfumeApi.Controllers;

[ApiController]
[Route("api/bottles")]
public class BottlesController : ControllerBase
{
    private readonly PerfumeRepository _repo;
    private readonly IConfiguration _config;

    public BottlesController(
        PerfumeRepository repo,
        IConfiguration config)
    {
        _repo = repo;
        _config = config;
    }

    private bool IsAdmin()
    {
        return AdminAuth.IsAdmin(Request, _config);
    }

    // GET /api/bottles
    // Customers can view available bottles.
    [HttpGet]
    public ActionResult<IEnumerable<Bottle>> GetAll()
    {
        return Ok(_repo.GetAllBottles());
    }

    // POST /api/bottles
    // Admin only.
    [HttpPost]
    public ActionResult<Bottle> Create(Bottle bottle)
    {
        if (!IsAdmin())
            return Unauthorized();

        if (string.IsNullOrWhiteSpace(bottle.Name))
            return BadRequest("Bottle name is required.");

        if (string.IsNullOrWhiteSpace(bottle.ImageUrl))
            return BadRequest("Bottle image is required.");

        if (bottle.ExtraPrice < 0)
            return BadRequest("Additional price cannot be negative.");

        var created = _repo.AddBottle(bottle);

        return Ok(created);
    }

    // PUT /api/bottles/5
    // Admin only.
    [HttpPut("{id:int}")]
    public IActionResult Update(int id, Bottle bottle)
    {
        if (!IsAdmin())
            return Unauthorized();

        if (string.IsNullOrWhiteSpace(bottle.Name))
            return BadRequest("Bottle name is required.");

        if (string.IsNullOrWhiteSpace(bottle.ImageUrl))
            return BadRequest("Bottle image is required.");

        if (bottle.ExtraPrice < 0)
            return BadRequest("Additional price cannot be negative.");

        return _repo.UpdateBottle(id, bottle)
            ? NoContent()
            : NotFound();
    }

    // DELETE /api/bottles/5
    // Admin only.
    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        if (!IsAdmin())
            return Unauthorized();

        return _repo.DeleteBottle(id)
            ? NoContent()
            : NotFound();
    }
}