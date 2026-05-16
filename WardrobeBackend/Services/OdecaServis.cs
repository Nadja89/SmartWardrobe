using WardrobeBackend.Data;
using WardrobeBackend.Interfaces;
using WardrobeBackend.Models;

namespace WardrobeBackend.Services
{
    public class OdecaServis : IOdecaServis
    {
        private readonly AppDbContext _context;

        public OdecaServis(AppDbContext context)
        {
            _context = context;
        }

        public List<Odeca> PreuzmiSvuOdecu()
        {
            return _context.Odeca.ToList();
        }

        public Odeca? PreuzmiOdecuPoId(int id)
        {
            return _context.Odeca.FirstOrDefault(o => o.Id == id);
        }

        public void DodajOdecu(Odeca odeca)
        {
            _context.Odeca.Add(odeca);
            _context.SaveChanges();
        }

        public bool AzurirajOdecu(int id, Odeca odeca)
        {
            var postojeca = _context.Odeca.FirstOrDefault(o => o.Id == id);
            if (postojeca == null)
                return false;

            postojeca.Tip = odeca.Tip;
            postojeca.Boja = odeca.Boja;
            postojeca.Sezona = odeca.Sezona;
            postojeca.SlikaUrl = odeca.SlikaUrl;

            _context.SaveChanges();
            return true;
        }

        public bool UkloniOdecu(int id)
        {
            var odeca = _context.Odeca.FirstOrDefault(o => o.Id == id);
            if (odeca == null)
                return false;

            _context.Odeca.Remove(odeca);
            _context.SaveChanges();
            return true;
        }
    }
}
