using PerfumeApi.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// The database is ONE file inside the PerfumeApi folder. No server, no SQL.
var dbPath = Path.Combine(builder.Environment.ContentRootPath, "aromiq.litedb");
builder.Services.AddSingleton(_ => new PerfumeRepository(dbPath));

// Allow the React website (any localhost port) to read the perfumes from this API.
builder.Services.AddCors(options =>
{
    options.AddPolicy("React", policy =>
        policy.SetIsOriginAllowed(origin =>
                  new Uri(origin).Host == "localhost" || new Uri(origin).Host == "127.0.0.1")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();

// Open the database now (creates the file and the sample perfumes on the first run).
app.Services.GetRequiredService<PerfumeRepository>();

app.UseCors("React");
app.UseStaticFiles();      // serves wwwroot: images, uploads and admin.html

// The owner's page lives in the backend: http://localhost:5000/admin
app.MapGet("/admin", () => Results.Redirect("/admin.html"));

app.MapControllers();

app.Run();
