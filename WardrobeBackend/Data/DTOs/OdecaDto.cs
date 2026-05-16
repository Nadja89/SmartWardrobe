public class OdecaDTO
{
    public string Tip { get; set; } = string.Empty;
    public string Kategorija { get; set; } = string.Empty;
    public string Boja { get; set; } = string.Empty;
    public string Sezona { get; set; } = string.Empty;
    public IFormFile? Slika { get; set; } // IFormFile je ključan za upload
}