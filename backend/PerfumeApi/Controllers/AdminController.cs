using Microsoft.AspNetCore.Mvc;

namespace PerfumeApi.Controllers;

[ApiController]
[Route("api/admin")]
public class AdminController : ControllerBase
{
    private readonly IConfiguration _config;

    public AdminController(IConfiguration config)
    {
        _config = config;
    }

    // GET /api/admin/check  -> 200 if the password is right, 401 if not
    [HttpGet("check")]
    public IActionResult Check()
    {
        return AdminAuth.IsAdmin(Request, _config) ? Ok() : Unauthorized();
    }
}
