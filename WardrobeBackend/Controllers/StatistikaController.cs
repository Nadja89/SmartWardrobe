using Microsoft.AspNetCore.Mvc;
using WardrobeBackend.Data;
using System.Linq;
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;

namespace WardrobeBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StatistikaController : ControllerBase
    {
        private readonly AppDbContext _context;

        public StatistikaController(AppDbContext context)
        {
            _context = context;
        }

        [Authorize]
        [HttpGet("po-odeci")]
       public async Task<IActionResult> StatistikaPoOdeci()
{
    var userIdString = User.FindFirstValue(ClaimTypes.NameIdentifier);
    if (string.IsNullOrEmpty(userIdString)) return Unauthorized();
    var userId = int.Parse(userIdString);

    var statistika = await _context.PlanoviOblacenja
        .Where(p => p.KorisnikId == userId && p.OdecaId != null) // Ignorišemo NULL
        .GroupBy(p => p.OdecaId)
        .Select(g => new
        {
            OdecaId = g.Key,
            BrojNosenja = g.Count()
        })
        .OrderByDescending(x => x.BrojNosenja)
        .ToListAsync();

    return Ok(statistika);
}
    }
}