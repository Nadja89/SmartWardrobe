using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace WardrobeBackend.Migrations
{
    /// <inheritdoc />
    public partial class Kombinacije : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Kombinacije",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    KorisnikId = table.Column<int>(type: "int", nullable: false),
                    DatumKreiranja = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Naziv = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Opis = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ListaOdeceId = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Kombinacije", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Kombinacije_Korisnici_KorisnikId",
                        column: x => x.KorisnikId,
                        principalTable: "Korisnici",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "KombinacijaOdeca",
                columns: table => new
                {
                    KombinacijaId = table.Column<int>(type: "int", nullable: false),
                    OdecaId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_KombinacijaOdeca", x => new { x.KombinacijaId, x.OdecaId });
                    table.ForeignKey(
                        name: "FK_KombinacijaOdeca_Kombinacije_KombinacijaId",
                        column: x => x.KombinacijaId,
                        principalTable: "Kombinacije",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_KombinacijaOdeca_Odeca_OdecaId",
                        column: x => x.OdecaId,
                        principalTable: "Odeca",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_KombinacijaOdeca_OdecaId",
                table: "KombinacijaOdeca",
                column: "OdecaId");

            migrationBuilder.CreateIndex(
                name: "IX_Kombinacije_KorisnikId",
                table: "Kombinacije",
                column: "KorisnikId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "KombinacijaOdeca");

            migrationBuilder.DropTable(
                name: "Kombinacije");
        }
    }
}
