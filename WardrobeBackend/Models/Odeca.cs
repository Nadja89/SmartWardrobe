namespace WardrobeBackend.Models
{
    public class Odeca
    {
        public int Id { get; set; }
        public string? Naziv { get; set; }
        public int KorisnikId { get; set; }
        public string? Tip { get; set; }
        public string? Kategorija { get; set; }
        public string? Boja { get; set; }
        public string? Sezona { get; set; }
        public string? SlikaUrl { get; set; }
        public DateTime DatumDodavanja { get; set; }
        public int BrojNosenja { get; set; }
        public List<KombinacijaOdeca> KombinacijaOdeca { get; set; } = new();
    }
}
