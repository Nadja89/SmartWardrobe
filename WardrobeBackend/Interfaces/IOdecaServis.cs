using WardrobeBackend.Models;

namespace WardrobeBackend.Interfaces
{
    public interface IOdecaServis
    {
        List<Odeca> PreuzmiSvuOdecu();
        Odeca? PreuzmiOdecuPoId(int id);
        void DodajOdecu(Odeca odeca);
        bool AzurirajOdecu(int id, Odeca odeca);
        bool UkloniOdecu(int id);
    }
}
