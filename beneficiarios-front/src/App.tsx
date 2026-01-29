import BeneficiariosPage from "./pages/BeneficiariosPage"
import { useTheme } from "./context/ThemeContext"

function App() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <div
      className={`min-h-screen flex transition-colors duration-300
        ${isDark
          ? "bg-slate-900 text-slate-100"
          : "bg-slate-50 text-slate-900"
        }
      `}
    >
      {/* Sidebar */}
      <aside
        className={`hidden md:block w-64 p-6 border-r
          ${isDark
            ? "bg-slate-800 border-slate-700"
            : "bg-white border-slate-200"
          }
        `}
      >
        <h2 className="text-xl font-bold text-cyan-400 mb-10">
          Beneficiarios
        </h2>

        <button className="w-full text-left px-3 py-2 rounded-lg bg-cyan-500/10 text-cyan-500">
          📋 Gestión
        </button>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header
          className={`h-16 flex items-center justify-between px-6 border-b
            ${isDark
              ? "border-slate-700 bg-slate-900"
              : "border-slate-200 bg-white"
            }
          `}
        >
          <h1 className="font-semibold tracking-wide">
            Panel de Administración
          </h1>

          <button
            onClick={toggleTheme}
            className={`px-3 py-1 rounded-lg text-sm transition-colors
              ${isDark
                ? "bg-slate-700 text-slate-100 hover:bg-slate-600"
                : "bg-slate-300 text-slate-900 hover:bg-slate-400"
              }
            `}
          >
            {isDark ? "🌙 Oscuro" : "☀️ Claro"}
          </button>
        </header>

        <main className="p-6 max-w-7xl w-full mx-auto">
          <BeneficiariosPage />
        </main>
      </div>
    </div>
  )
}

export default App
