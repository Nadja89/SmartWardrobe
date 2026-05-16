using Microsoft.EntityFrameworkCore;
using WardrobeBackend.Data;
using WardrobeBackend.Interfaces;
using WardrobeBackend.Models;

namespace WardrobeBackend.Services
{
    public class KombinacijaServis : IKombinacijaServis
    {
        private readonly AppDbContext _context;

        public KombinacijaServis(AppDbContext context)
        {
            _context = context;
        }

        public async Task<Kombinacija> SacuvajAsync(Kombinacija kombinacija)
        {
            _context.Kombinacije.Add(kombinacija);
           foreach (var ko in kombinacija.KombinacijaOdeca)
    {
        _context.Entry(ko).Property(x => x.OdecaId).IsModified = false;
    }

    await _context.SaveChangesAsync();
    return kombinacija;
}

        

        public async Task<List<Kombinacija>> PreuzmiSveAsync(int korisnikId)
        {
            return await _context.Kombinacije
                .Where(k => k.KorisnikId == korisnikId)
               .Include(k => k.KombinacijaOdeca)
                .ThenInclude(ko => ko.Odeca)
                .ToListAsync();
        }
    }
}
