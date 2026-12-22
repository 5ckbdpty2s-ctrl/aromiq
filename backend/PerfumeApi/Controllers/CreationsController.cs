using Microsoft.AspNetCore.Mvc;
using PerfumeApi.Data;
using PerfumeApi.Models;

namespace PerfumeApi.Controllers;

[ApiController]
[Route("api/creations")]
public class CreationsController : ControllerBase
{
    private readonly PerfumeRepository _repo;
    private readonly IConfiguration _config;

    public CreationsController(
        PerfumeRepository repo,
        IConfiguration config)
    {
        _repo = repo;
        _config = config;
    }

    private bool IsAdmin() =>
        AdminAuth.IsAdmin(Request, _config);

    [HttpGet]
    public ActionResult<IEnumerable<Creation>> GetAll()
    {
        return Ok(_repo.GetAllCreations());
    }

    [HttpGet("{id:int}")]
    public ActionResult<Creation> GetById(int id)
    {
        var creation = _repo.GetCreationById(id);

        if (creation == null)
            return NotFound();

        return Ok(creation);
    }

    [HttpPost]
    public ActionResult<Creation> Create(Creation creation)
    {
        if (!IsAdmin())
            return Unauthorized();

        var result = _repo.AddCreation(creation);

        return CreatedAtAction(
            nameof(GetById),
            new { id = result.Id },
            result
        );
    }

    [HttpPut("{id:int}")]
    public IActionResult Update(int id, Creation creation)
    {
        if (!IsAdmin())
            return Unauthorized();

        return _repo.UpdateCreation(id, creation)
            ? NoContent()
            : NotFound();
    }

    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        if (!IsAdmin())
            return Unauthorized();

        return _repo.DeleteCreation(id)
            ? NoContent()
            : NotFound();
    }
}