
using WardrobeBackend.Models;
using WardrobeBackend.Data;
using WardrobeBackend.Interfaces;
namespace WardrobeBackend.Services
{
public class VremeServis
{
    public VremenskiUslovi PreuzmiTrenutnoVreme()
    {
        
        return new VremenskiUslovi
        {
            Temperatura = 10,
            Kisa = true
        };
    }

    public string PrevediVremeUPredlog(VremenskiUslovi vreme)
    {
        if (vreme.Kisa)
            return "Jakna";

        if (vreme.Temperatura < 5)
            return "Zimska garderoba";

        return "Laganja garderoba";
    }
}
}