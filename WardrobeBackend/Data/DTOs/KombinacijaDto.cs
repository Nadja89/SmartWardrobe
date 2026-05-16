namespace WardrobeBackend.Models
{
    public class KombinacijaDto
    {
        public List<int> OdecaIds { get; set; } = new();
        public int Id { get; set; }
        public double Temperatura { get; set; }
        public string OpisVremena { get; set; }
        
    }
}
