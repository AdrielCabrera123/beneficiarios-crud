import { useEffect, useState } from "react"
import type { Beneficiario } from "../models/Beneficiario"
import {
  crearBeneficiario,
  actualizarBeneficiario,
} from "../api/beneficiariosApi"
import { motion } from "framer-motion"
import { useTheme } from "../context/ThemeContext"

interface Props {
  seleccionado?: Beneficiario | null
  onSaved: () => void
  onCancelEdit: () => void
}

// 🔹 Mock del catálogo DocumentoIdentidad
const tiposDocumento = [
  { id: 1, label: "DNI", longitud: 8, soloNumeros: true },
  { id: 2, label: "PAS", longitud: 9, soloNumeros: false },
  { id: 3, label: "CE", longitud: 9, soloNumeros: true },
]

// 🔹 Estado inicial
const initialFormState: Beneficiario = {
  id: 0,
  nombres: "",
  apellidos: "",
  documentoIdentidadId: 0,
  numeroDocumento: "",
  fechaNacimiento: "",
  sexo: "",
}

export default function BeneficiarioForm({
  seleccionado,
  onSaved,
  onCancelEdit,
}: Props) {
  const { isDark } = useTheme()

  const [form, setForm] = useState<Beneficiario>(initialFormState)
  const [errorDocumento, setErrorDocumento] = useState("")

  useEffect(() => {
    if (seleccionado) {
      setForm({
        ...seleccionado,
        fechaNacimiento:
          seleccionado.fechaNacimiento?.substring(0, 10) || "",
      })
      setErrorDocumento("")
    }
  }, [seleccionado])

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target

    if (name === "documentoIdentidadId") {
      setForm({
        ...form,
        documentoIdentidadId: Number(value),
        numeroDocumento: "",
      })
      setErrorDocumento("")
      return
    }

    if (name === "numeroDocumento") {
      const tipo = tiposDocumento.find(
        t => t.id === form.documentoIdentidadId
      )

      if (tipo) {
        if (tipo.soloNumeros && !/^\d*$/.test(value)) return
        if (value.length > tipo.longitud) return

        if (value.length < tipo.longitud) {
          setErrorDocumento(
            `Debe tener ${tipo.longitud} caracteres${
              tipo.soloNumeros ? " numéricos" : ""
            }`
          )
        } else {
          setErrorDocumento("")
        }
      }
    }

    setForm({
      ...form,
      [name]: value,
    })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (form.documentoIdentidadId === 0) {
      alert("⚠ Seleccione un tipo de documento")
      return
    }

    if (!form.sexo) {
      alert("⚠ Seleccione su sexo")
      return
    }

    if (errorDocumento) {
      alert("⚠ Corrige el número de documento")
      return
    }

    if (seleccionado) {
      await actualizarBeneficiario(form.id, form)
      onCancelEdit()
    } else {
      await crearBeneficiario(form)
    }

    alert("✔ Operación realizada correctamente")

    setForm(initialFormState)
    setErrorDocumento("")
    onSaved()
  }

  const tipoSeleccionado = tiposDocumento.find(
    t => t.id === form.documentoIdentidadId
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`backdrop-blur border rounded-2xl p-6 mb-10 shadow-xl transition-colors
        ${isDark
          ? "bg-slate-900/70 border-slate-800"
          : "bg-white border-slate-200"
        }
      `}
    >
      <h2 className="text-lg font-semibold mb-6 text-cyan-500">
        {seleccionado ? "Editar beneficiario" : "Nuevo beneficiario"}
      </h2>

      <form className="grid md:grid-cols-3 gap-5" onSubmit={handleSubmit}>
        {/* Nombres */}
        <input
          name="nombres"
          value={form.nombres}
          onChange={handleChange}
          placeholder="Nombres"
          className={`input
            ${isDark ? "bg-slate-800 text-slate-100" : "bg-white text-slate-900"}
          `}
          required
        />

        {/* Apellidos */}
        <input
          name="apellidos"
          value={form.apellidos}
          onChange={handleChange}
          placeholder="Apellidos"
          className={`input
            ${isDark ? "bg-slate-800 text-slate-100" : "bg-white text-slate-900"}
          `}
          required
        />

        {/* Tipo de documento */}
        <select
          name="documentoIdentidadId"
          value={form.documentoIdentidadId}
          onChange={handleChange}
          className={`input
            ${isDark ? "bg-slate-800 text-slate-100" : "bg-white text-slate-900"}
          `}
        >
          <option value={0}>Seleccione un tipo de documento</option>
          {tiposDocumento.map(td => (
            <option key={td.id} value={td.id}>
              {td.label}
            </option>
          ))}
        </select>

        {/* Número de documento */}
        <div>
          <input
            name="numeroDocumento"
            value={form.numeroDocumento}
            onChange={handleChange}
            placeholder={
              tipoSeleccionado
                ? `${tipoSeleccionado.longitud} caracteres`
                : "Número de documento"
            }
            className={`input
              ${isDark ? "bg-slate-800 text-slate-100" : "bg-white text-slate-900"}
              ${errorDocumento ? "border-red-500" : ""}
            `}
            disabled={form.documentoIdentidadId === 0}
            required
          />

          {errorDocumento && (
            <p className="text-sm text-red-500 mt-1">
              {errorDocumento}
            </p>
          )}
        </div>

        {/* Fecha de nacimiento */}
        <input
          type="date"
          name="fechaNacimiento"
          value={form.fechaNacimiento}
          onChange={handleChange}
          className={`input
            ${isDark ? "bg-slate-800 text-slate-100" : "bg-white text-slate-900"}
          `}
          required
        />

        {/* Sexo */}
        <select
          name="sexo"
          value={form.sexo}
          onChange={handleChange}
          className={`input
            ${isDark ? "bg-slate-800 text-slate-100" : "bg-white text-slate-900"}
          `}
        >
          <option value="">Seleccione su sexo</option>
          <option value="M">Masculino</option>
          <option value="F">Femenino</option>
        </select>

        {/* Botones */}
        <div className="flex items-end gap-3">
          <button className="btn-primary">
            {seleccionado ? "Actualizar" : "Guardar"}
          </button>

          {seleccionado && (
            <button
              type="button"
              onClick={() => {
                setForm(initialFormState)
                setErrorDocumento("")
                onCancelEdit()
              }}
              className="btn-secondary"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </motion.div>
  )
}
