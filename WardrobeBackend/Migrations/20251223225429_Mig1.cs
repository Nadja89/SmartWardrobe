using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace WardrobeBackend.Migrations
{
    /// <inheritdoc />
    public partial class Mig1 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_PlanoviOblacenja_Odeca_OdecaId",
                table: "PlanoviOblacenja");

            migrationBuilder.AlterColumn<int>(
                name: "OdecaId",
                table: "PlanoviOblacenja",
                type: "int",
                nullable: false,
                defaultValue: 0,
                oldClrType: typeof(int),
                oldType: "int",
                oldNullable: true);

            migrationBuilder.AddForeignKey(
                name: "FK_PlanoviOblacenja_Odeca_OdecaId",
                table: "PlanoviOblacenja",
                column: "OdecaId",
                principalTable: "Odeca",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_PlanoviOblacenja_Odeca_OdecaId",
                table: "PlanoviOblacenja");

            migrationBuilder.AlterColumn<int>(
                name: "OdecaId",
                table: "PlanoviOblacenja",
                type: "int",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "int");

            migrationBuilder.AddForeignKey(
                name: "FK_PlanoviOblacenja_Odeca_OdecaId",
                table: "PlanoviOblacenja",
                column: "OdecaId",
                principalTable: "Odeca",
                principalColumn: "Id");
        }
    }
}
