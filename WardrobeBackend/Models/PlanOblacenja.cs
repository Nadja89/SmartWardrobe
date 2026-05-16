namespace WardrobeBackend.Models; 
using System.ComponentModel.DataAnnotations.Schema;
public class PlanOblacenja
{
    public int Id { get; set; }
    public DateTime Datum { get; set; }

    public int KorisnikId { get; set; }

    public int OdecaId { get; set; }
    [ForeignKey("OdecaId")]
    public virtual Odeca? Odeca { get; set; }
}
