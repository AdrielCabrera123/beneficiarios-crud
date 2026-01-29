namespace BeneficiariosApi.Models;

public class Beneficiario
{
    public int Id { get; set; }
    public required string Nombres { get; set; }
    public required string Apellidos { get; set; }
    public int DocumentoIdentidadId { get; set; }
    public required string NumeroDocumento { get; set; }
    public DateTime FechaNacimiento { get; set; }
    public required string Sexo { get; set; }
}
