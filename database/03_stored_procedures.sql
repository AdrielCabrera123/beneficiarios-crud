USE BeneficiariosDB;
GO

-- ===============================
-- LISTAR BENEFICIARIOS
-- ===============================
CREATE PROCEDURE sp_ListarBeneficiarios
AS
BEGIN
    SELECT
        Id,
        Nombres,
        Apellidos,
        DocumentoIdentidadId,
        NumeroDocumento,
        FechaNacimiento,
        Sexo
    FROM Beneficiario;
END;
GO

-- ===============================
-- OBTENER BENEFICIARIO POR ID
-- ===============================
CREATE PROCEDURE sp_ObtenerBeneficiarioPorId
    @Id INT
AS
BEGIN
    SELECT
        Id,
        Nombres,
        Apellidos,
        DocumentoIdentidadId,
        NumeroDocumento,
        FechaNacimiento,
        Sexo
    FROM Beneficiario
    WHERE Id = @Id;
END;
GO

-- ===============================
-- INSERTAR BENEFICIARIO
-- ===============================
CREATE PROCEDURE sp_InsertarBeneficiario
    @Nombres VARCHAR(100),
    @Apellidos VARCHAR(100),
    @DocumentoIdentidadId INT,
    @NumeroDocumento VARCHAR(20),
    @FechaNacimiento DATE,
    @Sexo CHAR(1)
AS
BEGIN
    INSERT INTO Beneficiario
    (
        Nombres,
        Apellidos,
        DocumentoIdentidadId,
        NumeroDocumento,
        FechaNacimiento,
        Sexo
    )
    VALUES
    (
        @Nombres,
        @Apellidos,
        @DocumentoIdentidadId,
        @NumeroDocumento,
        @FechaNacimiento,
        @Sexo
    );
END;
GO

-- ===============================
-- ACTUALIZAR BENEFICIARIO
-- ===============================
CREATE PROCEDURE sp_ActualizarBeneficiario
    @Id INT,
    @Nombres VARCHAR(100),
    @Apellidos VARCHAR(100),
    @DocumentoIdentidadId INT,
    @NumeroDocumento VARCHAR(20),
    @FechaNacimiento DATE,
    @Sexo CHAR(1)
AS
BEGIN
    UPDATE Beneficiario
    SET
        Nombres = @Nombres,
        Apellidos = @Apellidos,
        DocumentoIdentidadId = @DocumentoIdentidadId,
        NumeroDocumento = @NumeroDocumento,
        FechaNacimiento = @FechaNacimiento,
        Sexo = @Sexo
    WHERE Id = @Id;
END;
GO

-- ===============================
-- ELIMINAR BENEFICIARIO
-- ===============================
CREATE PROCEDURE sp_EliminarBeneficiario
    @Id INT
AS
BEGIN
    DELETE FROM Beneficiario
    WHERE Id = @Id;
END;
GO

-- ===============================
-- LISTAR DOCUMENTOS DE IDENTIDAD
-- ===============================
CREATE PROCEDURE sp_ListarDocumentosIdentidad
AS
BEGIN
    SELECT Id, Nombre FROM DocumentoIdentidad;
END;
GO
