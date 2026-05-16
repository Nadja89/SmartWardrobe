namespace WardrobeBackend.Models;

public class Korisnik
{
    public int Id { get; set; }
    public string Ime { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Lozinka { get; set; } = string.Empty;

    public List<PlanOblacenja> PlanoviOblacenja { get; set; } = new();
}
