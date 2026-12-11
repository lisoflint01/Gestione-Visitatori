//History, Visitors, Admin pt1

using System.Linq;
using Microsoft.AspNetCore.Mvc;

namespace BackEnd.Controllers;

[ApiController]
[Route("api/[controller]")]
public class VisitorsController : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll() => Ok(FakeVisitDb.Visits.Where(v => v.OraUscita == null));

    [HttpPost("visitors")]
    public IActionResult Visitors([FromBody] CheckInRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Name) ||
            string.IsNullOrWhiteSpace(request.Host) ||
            string.IsNullOrWhiteSpace(request.Reason))
        {
            return BadRequest("Nome, persona referente e motivo incontro sono obbligatori.");
        }

        var nextId = FakeVisitDb.Visits.Count == 0 ? 1 : FakeVisitDb.Visits.Max(v => v.Id) + 1;
        var codice = Random.Shared.Next(1000, 9999).ToString();

        var visit = new VisitRecord
        {
            Id = nextId,
            Name = request.Name.Trim(),
            Company = string.IsNullOrWhiteSpace(request.Company) ? null : request.Company.Trim(),
            Host = request.Host.Trim(),
            Reason = request.Reason.Trim(),
            Codice = codice,
            OraIngresso = DateTime.Now,
            OraUscita = null
        };

        FakeVisitDb.Visits.Add(visit);
        return Ok(visit);
    }
    [HttpPost("checkout/{id}")]
    public IActionResult Checkout(int id)
    {
        var visit = FakeVisitDb.Visits.FirstOrDefault(v => v.Id == id && v.OraUscita == null);
        if (visit == null)
        {
            return NotFound("Visita non trovata o uscita già registrata.");
        }

        visit.OraUscita = DateTime.Now;
        return Ok(visit);
    }
}