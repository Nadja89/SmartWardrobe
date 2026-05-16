using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WardrobeBackend.Models
{
    public class Kombinacija
    {
        [Key]
        public int Id { get; set; }

        public int KorisnikId { get; set; }

        public DateTime DatumKreiranja { get; set; } = DateTime.Now;
        public double Temperatura{ get; set; }
        public string OpisVremena{ get; set; } = string.Empty;

       
        public ICollection<KombinacijaOdeca> KombinacijaOdeca { get; set; }
             = new List<KombinacijaOdeca>();
    }
}
