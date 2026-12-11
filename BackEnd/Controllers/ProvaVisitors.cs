namespace BackEnd.Controllers;

public static class FakeVisitDb
{
    public static List<VisitRecord> Visits { get; } =
    [
        new()
        {
            Id = 1,
            Name = "Luca Bianchi",
            Company = "Studio Alfa",
            Host = "Marco Rossi",
            Reason = "Riunione progetto",
            Codice = "1024",
            OraIngresso = DateTime.Now.AddHours(-1),
            OraUscita = null
        },
        new()
        {
            Id = 2,
            Name = "Giulia Verdi",
            Company = null,
            Host = "Elena Conti",
            Reason = "Consegna documenti",
            Codice = "2048",
            OraIngresso = DateTime.Now.AddHours(-3),
            OraUscita = DateTime.Now.AddHours(-2)
        }
    ];
}

public record CheckInRequest(string? Name, string? Company, string? Host, string? Reason);
public record CheckOutRequest(string? Name, string? Codice);

public class VisitRecord
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Company { get; set; }
    public string Host { get; set; } = string.Empty;
    public string Reason { get; set; } = string.Empty;
    public string Codice { get; set; } = string.Empty;
    public DateTime OraIngresso { get; set; }
    public DateTime? OraUscita { get; set; }
}