using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace WardrobeBackend.Migrations
{
    /// <inheritdoc />
    public partial class K6 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_PlanoviOblacenja_Odeca_OdecaId",
                table: "PlanoviOblacenja");

            migrationBuilder.RenameColumn(
                name: "OdecaId",
                table: "PlanoviOblacenja",
                newName: "KombinacijaId");

            migrationBuilder.RenameIndex(
                name: "IX_PlanoviOblacenja_OdecaId",
                table: "PlanoviOblacenja",
                newName: "IX_PlanoviOblacenja_KombinacijaId");

            migrationBuilder.AddForeignKey(
                name: "FK_PlanoviOblacenja_Kombinacije_KombinacijaId",
                table: "PlanoviOblacenja",
                column: "KombinacijaId",
                principalTable: "Kombinacije",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_PlanoviOblacenja_Kombinacije_KombinacijaId",
                table: "PlanoviOblacenja");

            migrationBuilder.RenameColumn(
                name: "KombinacijaId",
                table: "PlanoviOblacenja",
                newName: "OdecaId");

            migrationBuilder.RenameIndex(
                name: "IX_PlanoviOblacenja_KombinacijaId",
                table: "PlanoviOblacenja",
                newName: "IX_PlanoviOblacenja_OdecaId");

            migrationBuilder.AddForeignKey(
                name: "FK_PlanoviOblacenja_Odeca_OdecaId",
                table: "PlanoviOblacenja",
                column: "OdecaId",
                principalTable: "Odeca",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
