using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using WardrobeBackend.Data;
using WardrobeBackend.Models;

namespace WardrobeBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class KorisnikController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _configuration;

        public KorisnikController(AppDbContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        
        [HttpPost("register")]
        public IActionResult Register([FromBody] Korisnik korisnik)
        {
            if (_context.Korisnici.Any(k => k.Email == korisnik.Email))
                return BadRequest("Nalog već postoji");

            _context.Korisnici.Add(korisnik);
            _context.SaveChanges();

            return Ok("Uspešna registracija");
        }

        
        [HttpPost("login")]
        public IActionResult Login([FromBody] Korisnik login)
        {
            var korisnik = _context.Korisnici
                .FirstOrDefault(k => k.Email == login.Email && k.Lozinka == login.Lozinka);

            if (korisnik == null)
                return Unauthorized("Pogrešan email ili lozinka");

            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, korisnik.Id.ToString()),
                new Claim(ClaimTypes.Email, korisnik.Email)
            };

            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_configuration["Jwt:Key"])
            );

            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: _configuration["Jwt:Issuer"],
                audience: _configuration["Jwt:Audience"],
                claims: claims,
                expires: DateTime.Now.AddHours(2),
                signingCredentials: creds
            );

            return Ok(new
            {
                token = new JwtSecurityTokenHandler().WriteToken(token)
            });
        }
    }
}
