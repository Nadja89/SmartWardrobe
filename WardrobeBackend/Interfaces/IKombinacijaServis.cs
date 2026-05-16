using WardrobeBackend.Models;

namespace WardrobeBackend.Interfaces
{
    public interface IKombinacijaServis
    {
        Task<Kombinacija> SacuvajAsync(Kombinacija kombinacija);
        Task<List<Kombinacija>> PreuzmiSveAsync(int korisnikId);
    }
}
