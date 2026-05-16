using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace WardrobeBackend.Migrations
{
    /// <inheritdoc />
    public partial class KombinacijeFix2 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Kombinacije_Korisnici_KorisnikId",
                table: "Kombinacije");

            migrationBuilder.DropIndex(
                name: "IX_Kombinacije_KorisnikId",
                table: "Kombinacije");

            migrationBuilder.DropColumn(
                name: "ListaOdeceId",
                table: "Kombinacije");

            migrationBuilder.DropColumn(
                name: "Naziv",
                table: "Kombinacije");

            migrationBuilder.DropColumn(
                name: "Opis",
                table: "Kombinacije");

            migrationBuilder.AddColumn<int>(
                name: "Id",
                table: "KombinacijaOdeca",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Id",
                table: "KombinacijaOdeca");

            migrationBuilder.AddColumn<string>(
                name: "ListaOdeceId",
                table: "Kombinacije",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Naziv",
                table: "Kombinacije",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Opis",
                table: "Kombinacije",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_Kombinacije_KorisnikId",
                table: "Kombinacije",
                column: "KorisnikId");

            migrationBuilder.AddForeignKey(
                name: "FK_Kombinacije_Korisnici_KorisnikId",
                table: "Kombinacije",
                column: "KorisnikId",
                principalTable: "Korisnici",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
