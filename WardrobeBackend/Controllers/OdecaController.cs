using Microsoft.AspNetCore.Mvc;
using WardrobeBackend.Models;
using WardrobeBackend.Services;
using WardrobeBackend.Interfaces;

namespace WardrobeBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OdecaController : ControllerBase
    {
        private readonly IOdecaServis _odecaServis;

        public OdecaController(IOdecaServis odecaServis)
        {
            _odecaServis = odecaServis;
        }

        // GET: api/odeca
        [HttpGet]
        public IActionResult GetAll()
        {
            var odeca = _odecaServis.PreuzmiSvuOdecu();
            return Ok(odeca);
        }

        // GET: api/odeca/{id}
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var item = _odecaServis.PreuzmiOdecuPoId(id);
            if (item == null)
                return NotFound();

            return Ok(item);
        }

        // POST: api/odeca
[HttpPost]
public async Task<IActionResult> Create([FromForm] OdecaDTO model)
{
    
    string slikaUrl = "";
    if (model.Slika != null)
    {
        var folder = Path.Combine("wwwroot", "images");
        Directory.CreateDirectory(folder);

        var fileName = Guid.NewGuid() + Path.GetExtension(model.Slika.FileName);
        var path = Path.Combine(folder, fileName);

        using (var stream = new FileStream(path, FileMode.Create))
        {
            await model.Slika.CopyToAsync(stream);
        }
        slikaUrl = "/images/" + fileName;
    }

    
    var novaOdeca = new Odeca
    {
        Tip = model.Tip,
        Kategorija = model.Kategorija,
        Boja = model.Boja,
        Sezona = model.Sezona,
        SlikaUrl = slikaUrl
    };

    _odecaServis.DodajOdecu(novaOdeca);
    return CreatedAtAction(nameof(GetById), new { id = novaOdeca.Id }, novaOdeca);
}


        // DELETE: api/odeca/{id}
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var uspesno = _odecaServis.UkloniOdecu(id);
            if (!uspesno)
                return NotFound();

            return NoContent();
        }
        [HttpPost("upload")]
public async Task<IActionResult> Upload(IFormFile file)
{
    var folder = Path.Combine("wwwroot", "images");
    Directory.CreateDirectory(folder);

    var fileName = Guid.NewGuid() + Path.GetExtension(file.FileName);
    var path = Path.Combine(folder, fileName);

    using var stream = new FileStream(path, FileMode.Create);
    await file.CopyToAsync(stream);

    return Ok(new { url = "/images/" + fileName });
}

    }
}
