import { useEffect, useState } from "react"
import type { Beneficiario } from "../models/Beneficiario"
import {
  obtenerBeneficiarios,
  eliminarBeneficiario,
} from "../api/beneficiariosApi"
import BeneficiarioForm from "../components/BeneficiarioForm"
import { motion } from "framer-motion"
import { useTheme } from "../context/ThemeContext"

// 🔹 Mapeo simple de tipos de documento
const tiposDocumento: Record<number, string> = {
  1: "DNI",
  2: "PAS",
  3: "CE",
}

function formatearFecha(fecha?: string) {
  if (!fecha) return ""
  return new Date(fecha).toLocaleDateString("es-PE")
}

export default function BeneficiariosPage() {
  const { isDark } = useTheme()

  const [data, setData] = useState<Beneficiario[]>([])
  const [editando, setEditando] = useState<Beneficiario | null>(null)
  const [loading, setLoading] = useState(true)

  function cargar() {
    setLoading(true)
    obtenerBeneficiarios()
      .then(setData)
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    cargar()
  }, [])

  async function eliminar(id: number) {
    if (!confirm("¿Eliminar beneficiario?")) return
    await eliminarBeneficiario(id)
    cargar()
  }

  return (
    <>
      <BeneficiarioForm
        seleccionado={editando}
        onSaved={() => {
          setEditando(null)
          cargar()
        }}
        onCancelEdit={() => setEditando(null)}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className={`backdrop-blur border rounded-2xl overflow-hidden transition-colors
          ${isDark
            ? "bg-slate-900/70 border-slate-800"
            : "bg-white border-slate-200"
          }
        `}
      >
        <table className="w-full text-sm">
          <thead
            className={`text-xs uppercase
              ${isDark
                ? "bg-slate-800 text-slate-400"
                : "bg-slate-100 text-slate-600"
              }
            `}
          >
            <tr>
              <th className="px-4 py-3 text-left">ID</th>
              <th className="px-4 py-3 text-left">Nombres</th>
              <th className="px-4 py-3 text-left">Apellidos</th>
              <th className="px-4 py-3 text-left">Tipo de Documento</th>
              <th className="px-4 py-3 text-left">N° Documento</th>
              <th className="px-4 py-3 text-left">Fecha Nacimiento</th>
              <th className="px-4 py-3 text-left">Sexo</th>
              <th className="px-4 py-3 text-left">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={8}
                  className={`py-6 text-center
                    ${isDark ? "text-slate-400" : "text-slate-500"}
                  `}
                >
                  Cargando beneficiarios...
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className={`py-6 text-center
                    ${isDark ? "text-slate-400" : "text-slate-500"}
                  `}
                >
                  No hay beneficiarios registrados
                </td>
              </tr>
            ) : (
              data.map(b => (
                <tr
                  key={b.id}
                  className={`border-t transition
                    ${isDark
                      ? "border-slate-800 hover:bg-slate-800/40"
                      : "border-slate-200 hover:bg-slate-50"
                    }
                  `}
                >
                  <td className="px-4 py-3">{b.id}</td>
                  <td className="px-4 py-3">{b.nombres}</td>
                  <td className="px-4 py-3">{b.apellidos}</td>
                  <td className="px-4 py-3">
                    {tiposDocumento[b.documentoIdentidadId] ?? "—"}
                  </td>
                  <td className="px-4 py-3">{b.numeroDocumento}</td>
                  <td className="px-4 py-3">
                    {formatearFecha(b.fechaNacimiento)}
                  </td>
                  <td className="px-4 py-3">
                    {b.sexo === "M" ? "Masculino" : "Femenino"}
                  </td>
                  <td className="px-4 py-3 flex gap-2">
                    <button className="btn-warning" onClick={() => setEditando(b)}>
                      Editar
                    </button>
                    <button className="btn-danger" onClick={() => eliminar(b.id)}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </motion.div>
    </>
  )
}
