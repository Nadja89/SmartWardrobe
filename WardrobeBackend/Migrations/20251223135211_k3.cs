using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace WardrobeBackend.Migrations
{
    /// <inheritdoc />
    public partial class k3 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "OpisVremena",
                table: "Kombinacije",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<double>(
                name: "Temperatura",
                table: "Kombinacije",
                type: "float",
                nullable: false,
                defaultValue: 0.0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "OpisVremena",
                table: "Kombinacije");

            migrationBuilder.DropColumn(
                name: "Temperatura",
                table: "Kombinacije");
        }
    }
}
