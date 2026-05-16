using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using WardrobeBackend.Data;
using WardrobeBackend.DTO;
using WardrobeBackend.Models;
using Microsoft.EntityFrameworkCore;
using WardrobeBackend.Services;
using WardrobeBackend.Interfaces;

namespace WardrobeBackend.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class KombinacijaController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IKombinacijaServis _kombinacijaServis;

        public KombinacijaController(AppDbContext context, IKombinacijaServis kombinacijaServis)
        {
            _context = context;
            _kombinacijaServis = kombinacijaServis;
        }

        // POST: api/Kombinacija
        [HttpPost]
        public async Task<IActionResult> Sacuvaj([FromBody] KombinacijaDto dto)
        {
            var userIdString = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(userIdString)) return Unauthorized();
            
            var userId = int.Parse(userIdString);

            if (dto.OdecaIds == null || !dto.OdecaIds.Any())
            {
                return BadRequest("Morate izabrati bar jedan komad odeće.");
            }

            // Provera da li sva odeća postoji u bazi
            var postojecaOdecaIds = await _context.Odeca
                .Where(o => dto.OdecaIds.Contains(o.Id))
                .Select(o => o.Id)
                .ToListAsync();

            if (postojecaOdecaIds.Count != dto.OdecaIds.Count)
            {
                return BadRequest("Jedan ili više ID-eva odeće ne postoji u bazi.");
            }

            var kombinacija = new Kombinacija
            {
                KorisnikId = userId,
                Temperatura = dto.Temperatura,
                OpisVremena = dto.OpisVremena,
                DatumKreiranja = DateTime.Now, // Osiguravamo da imamo datum
                KombinacijaOdeca = dto.OdecaIds.Select(id => new KombinacijaOdeca
                {
                    OdecaId = id
                }).ToList()
            };

            await _kombinacijaServis.SacuvajAsync(kombinacija);

            return Ok(new
            {
                poruka = "Kombinacija uspešno sačuvana",
                id = kombinacija.Id,
                temperatura = kombinacija.Temperatura,
                vreme = kombinacija.OpisVremena
            });
        }

        // GET: api/Kombinacija
        [HttpGet]
        public async Task<IActionResult> GetMojeKombinacije()
        {
            var userIdString = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(userIdString)) return Unauthorized();

            var userId = int.Parse(userIdString);

            // Koristimo .Include i .ThenInclude da izvučemo podatke o odeći kroz veznu tabelu
            var kombinacije = await _context.Kombinacije
                .Where(k => k.KorisnikId == userId)
                .Include(k => k.KombinacijaOdeca)
                    .ThenInclude(ko => ko.Odeca)
                .OrderByDescending(k => k.DatumKreiranja) // Najnovije kombinacije prve
                .Select(k => new
                {
                    Id = k.Id,
                    Temperatura = k.Temperatura,
                    OpisVremena = k.OpisVremena,
                    DatumKreiranja = k.DatumKreiranja,
                    // Mapiramo odeću tako da JS dobije listu sa SlikaUrl
                    Odeca = k.KombinacijaOdeca.Select(ko => new
                    {
                        Id = ko.Odeca.Id,
                        Tip = ko.Odeca.Tip,
                        Boja = ko.Odeca.Boja,
                        SlikaUrl = ko.Odeca.SlikaUrl
                    }).ToList()
                })
                .ToListAsync();

            return Ok(kombinacije);
        }

        // DELETE: api/Kombinacija/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> Obrisi(int id)
        {
            var userIdString = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(userIdString)) return Unauthorized();
            
            var userId = int.Parse(userIdString);

            var kombinacija = await _context.Kombinacije
                .FirstOrDefaultAsync(k => k.Id == id && k.KorisnikId == userId);

            if (kombinacija == null) return NotFound("Kombinacija nije pronađena.");

            _context.Kombinacije.Remove(kombinacija);
            await _context.SaveChangesAsync();

            return Ok(new { poruka = "Kombinacija obrisana" });
        }
    }
}