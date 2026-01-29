CREATE DATABASE BeneficiariosDB;
GO

USE BeneficiariosDB;
GO

-- Tabla DocumentoIdentidad
CREATE TABLE DocumentoIdentidad (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nombre VARCHAR(50) NOT NULL
);
GO

-- Tabla Beneficiario
CREATE TABLE Beneficiario (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nombres VARCHAR(100) NOT NULL,
    Apellidos VARCHAR(100) NOT NULL,
    DocumentoIdentidadId INT NOT NULL,
    NumeroDocumento VARCHAR(20) NOT NULL,
    FechaNacimiento DATE NOT NULL,
    Sexo CHAR(1) NOT NULL,
    CONSTRAINT FK_Beneficiario_Documento
        FOREIGN KEY (DocumentoIdentidadId)
        REFERENCES DocumentoIdentidad(Id)
);
GO
