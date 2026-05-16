using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WardrobeBackend.Models
{
    public class KombinacijaOdeca
    {

        public int KombinacijaId { get; set; }
        public Kombinacija Kombinacija { get; set; } 

        public int OdecaId { get; set; }
        public Odeca Odeca { get; set; }
    }
}
