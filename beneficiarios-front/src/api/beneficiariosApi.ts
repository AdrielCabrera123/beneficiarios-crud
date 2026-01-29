import type { Beneficiario } from "../models/Beneficiario"

const API_URL = "http://localhost:5269/api/beneficiarios"

// 🔹 GET: listar beneficiarios
export async function obtenerBeneficiarios(): Promise<Beneficiario[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Error al obtener beneficiarios")
  }

  return response.json()
}

// 🔹 POST: crear beneficiario
export async function crearBeneficiario(
  beneficiario: Beneficiario
): Promise<void> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(beneficiario),
  })

  if (!response.ok) {
    throw new Error("Error al crear beneficiario")
  }
}

// 🔹 PUT: actualizar beneficiario
export async function actualizarBeneficiario(
  id: number,
  beneficiario: Beneficiario
): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(beneficiario),
  })

  if (!response.ok) {
    throw new Error("Error al actualizar beneficiario")
  }
}

// 🔹 DELETE: eliminar beneficiario
export async function eliminarBeneficiario(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Error al eliminar beneficiario")
  }
}
