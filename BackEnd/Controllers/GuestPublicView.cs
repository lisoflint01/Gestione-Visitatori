using System.Linq;
using Microsoft.AspNetCore.Mvc;

namespace BackEnd.Controllers;

[ApiController]
[Route("api/[controller]")]
public class GuestCheckInOutController : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll() => Ok(FakeVisitDb.Visits);

    [HttpPost("check-in")]
    public IActionResult CheckIn([FromBody] CheckInRequest request)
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
}