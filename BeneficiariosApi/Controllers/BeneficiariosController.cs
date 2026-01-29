using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using System.Data;
using BeneficiariosApi.Models;

namespace BeneficiariosApi.Controllers;

[ApiController]
[Route("api/beneficiarios")]
public class BeneficiariosController : ControllerBase
{
    private readonly IConfiguration _config;

    public BeneficiariosController(IConfiguration config)
    {
        _config = config;
    }

    // 🔹 GET: api/beneficiarios
    [HttpGet]
    public IActionResult Get()
    {
        var lista = new List<Beneficiario>();

        using var cn = new SqlConnection(_config.GetConnectionString("Default"));
        using var cmd = new SqlCommand("sp_Beneficiario_Listar", cn);
        cmd.CommandType = CommandType.StoredProcedure;

        cn.Open();
        using var dr = cmd.ExecuteReader();

        while (dr.Read())
        {
            lista.Add(new Beneficiario
            {
                Id = Convert.ToInt32(dr["Id"]),
                Nombres = dr["Nombres"].ToString()!,
                Apellidos = dr["Apellidos"].ToString()!,
                DocumentoIdentidadId = Convert.ToInt32(dr["DocumentoIdentidadId"]),
                NumeroDocumento = dr["NumeroDocumento"].ToString()!,
                FechaNacimiento = Convert.ToDateTime(dr["FechaNacimiento"]),
                Sexo = dr["Sexo"].ToString()!
            });
        }

        return Ok(lista);
    }

    // 🔹 POST: api/beneficiarios
    [HttpPost]
    public IActionResult Post([FromBody] Beneficiario b)
    {
        using var cn = new SqlConnection(_config.GetConnectionString("Default"));
        using var cmd = new SqlCommand("sp_Beneficiario_Insertar", cn);
        cmd.CommandType = CommandType.StoredProcedure;

        cmd.Parameters.AddWithValue("@Nombres", b.Nombres);
        cmd.Parameters.AddWithValue("@Apellidos", b.Apellidos);
        cmd.Parameters.AddWithValue("@DocumentoIdentidadId", b.DocumentoIdentidadId);
        cmd.Parameters.AddWithValue("@NumeroDocumento", b.NumeroDocumento);
        cmd.Parameters.AddWithValue("@FechaNacimiento", b.FechaNacimiento);
        cmd.Parameters.AddWithValue("@Sexo", b.Sexo);

        cn.Open();
        cmd.ExecuteNonQuery();

        return Ok(new { message = "Beneficiario creado correctamente" });
    }

    // 🔹 PUT: api/beneficiarios/{id}
    [HttpPut("{id}")]
    public IActionResult Put(int id, [FromBody] Beneficiario b)
    {
        using var cn = new SqlConnection(_config.GetConnectionString("Default"));
        using var cmd = new SqlCommand("sp_Beneficiario_Actualizar", cn);
        cmd.CommandType = CommandType.StoredProcedure;

        cmd.Parameters.AddWithValue("@Id", id);
        cmd.Parameters.AddWithValue("@Nombres", b.Nombres);
        cmd.Parameters.AddWithValue("@Apellidos", b.Apellidos);
        cmd.Parameters.AddWithValue("@DocumentoIdentidadId", b.DocumentoIdentidadId);
        cmd.Parameters.AddWithValue("@NumeroDocumento", b.NumeroDocumento);
        cmd.Parameters.AddWithValue("@FechaNacimiento", b.FechaNacimiento);
        cmd.Parameters.AddWithValue("@Sexo", b.Sexo);

        cn.Open();
        cmd.ExecuteNonQuery();

        return Ok(new { message = "Beneficiario actualizado correctamente" });
    }

    // 🔹 DELETE: api/beneficiarios/{id}
    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        using var cn = new SqlConnection(_config.GetConnectionString("Default"));
        using var cmd = new SqlCommand("sp_Beneficiario_Eliminar", cn);
        cmd.CommandType = CommandType.StoredProcedure;

        cmd.Parameters.AddWithValue("@Id", id);

        cn.Open();
        cmd.ExecuteNonQuery();

        return Ok(new { message = "Beneficiario eliminado correctamente" });
    }
}
