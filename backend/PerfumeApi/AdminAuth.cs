using System.Security.Cryptography;
using System.Text;

namespace PerfumeApi;

// Checks the owner's password. The admin page sends it in the "X-Admin-Key" header.
// The password itself is stored in appsettings.json ("AdminPassword").
public static class AdminAuth
{
    public static bool IsAdmin(HttpRequest request, IConfiguration config)
    {
        var expected = config["AdminPassword"];
        if (string.IsNullOrEmpty(expected)) return false;   // no password set = nobody gets in

        var given = request.Headers["X-Admin-Key"].ToString();
        var a = Encoding.UTF8.GetBytes(given);
        var b = Encoding.UTF8.GetBytes(expected);
        return a.Length == b.Length && CryptographicOperations.FixedTimeEquals(a, b);
    }
}
