using Microsoft.AspNetCore.Mvc;
using WardrobeBackend.Data;
using WardrobeBackend.Models;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;



namespace WardrobeBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class PlanOblacenjaController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PlanOblacenjaController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/PlanOblacenja
      [HttpGet]
public async Task<IActionResult> GetSvePlanove()
{
    var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    // Koristimo .Select da bismo ručno spakovali podatke i osigurali da slike stignu
    var planovi = await _context.PlanoviOblacenja
        .Where(p => p.KorisnikId == userId)
        .Select(p => new {
            p.Id,
            p.Datum,
            p.OdecaId,
            Odeca = new {
                p.Odeca.Id,
                p.Odeca.Tip,
                p.Odeca.Boja,
                p.Odeca.SlikaUrl 
            }
        })
        .ToListAsync();

    return Ok(planovi);
}
        
        [HttpGet("korisnik/{korisnikId}")]
        public IActionResult PreuzmiZaKorisnika(int korisnikId)
        {
            var planovi = _context.PlanoviOblacenja
                .Where(p => p.KorisnikId == korisnikId)
                .Include(p => p.Odeca) 
        .AsNoTracking()
                .ToList();

            return Ok(planovi);
        }

        // POST: api/PlanOblacenja
[HttpPost]
[Authorize]
public IActionResult DodajPlan([FromBody] PlanOblacenja plan)
{
    if (plan == null)
        return BadRequest("Plan je null");

    var claim = User.FindFirst(ClaimTypes.NameIdentifier);

    if (claim == null)
        return Unauthorized("TOKEN NE STIŽE DO BACKENDA");

    plan.KorisnikId = int.Parse(claim.Value);

    _context.PlanoviOblacenja.Add(plan);
    _context.SaveChanges();

    return Ok(plan);
}


        // DELETE: api/PlanOblacenja/5
        [HttpDelete("{id}")]
        public IActionResult ObrisiPlan(int id)
        {
            var plan = _context.PlanoviOblacenja.Find(id);
            if (plan == null)
                return NotFound();

            _context.PlanoviOblacenja.Remove(plan);
            _context.SaveChanges();

            return Ok();
        }
        [HttpGet("moji")]
        public IActionResult MojiPlanovi()
        {
           var korisnikId = int.Parse(User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)!.Value);

           var planovi = _context.PlanoviOblacenja
                .Where(p => p.KorisnikId == korisnikId)
                .Include(p=>p.Odeca)
                .ToList();

            return Ok(planovi);
        }

    }

}
