using Microsoft.EntityFrameworkCore;
using WardrobeBackend.Models;

namespace WardrobeBackend.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<Korisnik> Korisnici { get; set; }
    public DbSet<PlanOblacenja> PlanoviOblacenja { get; set; }
    public DbSet<Odeca> Odeca { get; set; }
   public DbSet<Kombinacija> Kombinacije { get; set; }
public DbSet<KombinacijaOdeca> KombinacijaOdeca { get; set; }



   protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    modelBuilder.Entity<KombinacijaOdeca>()
        .HasKey(ko => new { ko.KombinacijaId, ko.OdecaId });

    modelBuilder.Entity<KombinacijaOdeca>()
        .HasOne(ko => ko.Kombinacija)
        .WithMany(k => k.KombinacijaOdeca)
        .HasForeignKey(ko => ko.KombinacijaId);

    modelBuilder.Entity<KombinacijaOdeca>()
        .HasOne(ko => ko.Odeca)
        .WithMany(o => o.KombinacijaOdeca)
        .HasForeignKey(ko => ko.OdecaId);
}
}

