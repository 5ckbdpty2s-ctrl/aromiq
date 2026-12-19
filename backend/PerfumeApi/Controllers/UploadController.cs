using Microsoft.AspNetCore.Mvc;

namespace PerfumeApi.Controllers;

[ApiController]
[Route("api/[controller]")]   // => /api/upload
public class UploadController : ControllerBase
{
    private static readonly string[] Allowed = { ".jpg", ".jpeg", ".png", ".webp", ".gif" };
    private readonly IWebHostEnvironment _env;
    private readonly IConfiguration _config;

    public UploadController(IWebHostEnvironment env, IConfiguration config)
    {
        _env = env;
        _config = config;
    }

    // POST /api/upload   (multipart form, field name: "file") -> owner only
    // Saves the photo in wwwroot/uploads and returns its URL.
    [HttpPost]
    [RequestSizeLimit(5_000_000)]   // 5 MB max
    public async Task<IActionResult> Upload(IFormFile file)
    {
        if (!AdminAuth.IsAdmin(Request, _config)) return Unauthorized();

        if (file is null || file.Length == 0)
            return BadRequest("No file received.");

        var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
        if (!Allowed.Contains(ext))
            return BadRequest("Only jpg, png, webp or gif images are allowed.");

        var folder = Path.Combine(_env.WebRootPath, "uploads");
        Directory.CreateDirectory(folder);

        var fileName = Guid.NewGuid().ToString("N") + ext;   // never trust the user's file name
        using (var stream = System.IO.File.Create(Path.Combine(folder, fileName)))
        {
            await file.CopyToAsync(stream);
        }

        return Ok(new { url = "/uploads/" + fileName });
    }
}
