# 📌 Beneficiarios CRUD – Prueba Técnica

Sistema CRUD de Beneficiarios desarrollado como prueba técnica para evaluar conocimientos en **Frontend, Backend y Base de Datos**, utilizando un stack moderno y buenas prácticas.

---

## 🧱 Tecnologías utilizadas

### Frontend
- React
- Vite
- TypeScript
- TailwindCSS
- Fetch API

### Backend
- ASP.NET Core Web API (.NET)
- C#
- SQL Server

### Base de Datos
- SQL Server
- Stored Procedures

---

## 🗂️ Estructura del proyecto

beneficiarios-crud/
├── BeneficiariosApi        # Backend (.NET Web API)
├── beneficiarios-front     # Frontend (React + Vite)
├── database                # Scripts SQL
│   ├── 01_create_tables.sql
│   ├── 02_seed_documento_identidad.sql
│   └── 03_stored_procedures.sql
├── screenshots             # Evidencias del sistema (opcional)
└── README.md

---

## ⚙️ Requisitos previos

Asegúrate de tener instalado:

- Node.js v18 o superior  
- .NET SDK 7 u 8  
- SQL Server (Express o superior)  
- SQL Server Management Studio (SSMS)  

---

## 🗄️ Base de Datos (SQL Server)

### 1️⃣ Crear la base de datos y tablas

Ejecutar en SQL Server Management Studio:

database/01_create_tables.sql

### 2️⃣ Insertar datos de ejemplo

database/02_seed_documento_identidad.sql

Incluye:
- DNI
- Carnet de Extranjería
- Pasaporte

### 3️⃣ Crear Stored Procedures

database/03_stored_procedures.sql

> Los scripts SQL incluidos representan la estructura y procedimientos utilizados por la aplicación.

---

## 🚀 Backend – ASP.NET Core Web API

### 📂 Ubicación
BeneficiariosApi

### ▶️ Ejecutar el backend

dotnet restore  
dotnet run

### 🌐 URLs importantes
- API: http://localhost:5269
- Swagger: http://localhost:5269/swagger

---

## 🎨 Frontend – React + Vite

### 📂 Ubicación
beneficiarios-front

### ▶️ Ejecutar el frontend

npm install  
npm run dev

### 🌐 URL de la aplicación
http://localhost:5173

---

## 🔁 Funcionalidades del sistema

- Listar beneficiarios
- Crear beneficiarios
- Editar beneficiarios
- Eliminar beneficiarios
- Consumo de API REST
- Validaciones en formularios
- UI moderna con TailwindCSS

---

## 🧪 Endpoints principales

- GET /api/beneficiarios
- POST /api/beneficiarios
- PUT /api/beneficiarios/{id}
- DELETE /api/beneficiarios/{id}
- GET /api/documentos-identidad

---

## 👨‍💻 Autor

Adriel Cabrera  
Prueba técnica – Desarrollo Full Stack
