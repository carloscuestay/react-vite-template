// ============================================================
//  HERRAMIENTAS – Utilidades y diagnósticos del sistema
// ============================================================
import { useState } from 'react'
import { Wrench, Terminal, CheckCircle, XCircle, Loader } from 'lucide-react'

const TOOLS = [
  { id: 'ping',     label: 'Ping API',          desc: 'Verifica conectividad con el backend',      icon: '📡' },
  { id: 'db',       label: 'Estado Base de Datos', desc: 'Comprueba la conexión a la BD',           icon: '🗄️' },
  { id: 'cache',    label: 'Limpiar caché',      desc: 'Elimina datos en caché del sistema',        icon: '🧹' },
  { id: 'logs',     label: 'Ver logs',           desc: 'Consulta los registros recientes',          icon: '📋' },
  { id: 'env',      label: 'Variables de entorno', desc: 'Revisa la configuración del entorno',     icon: '⚙️' },
  { id: 'backup',   label: 'Backup manual',      desc: 'Genera una copia de seguridad',             icon: '💾' },
]

export default function Herramientas() {
  const [results, setResults] = useState({})

  const runTool = async (id) => {
    setResults(r => ({ ...r, [id]: 'loading' }))
    // =========================================================
    // INTEGRATION POINT: Llamar endpoint de herramienta
    // import { toolService } from '@/services/api'
    // await toolService.create({ tool: id })
    // =========================================================
    await new Promise(res => setTimeout(res, 1200))
    setResults(r => ({ ...r, [id]: Math.random() > 0.2 ? 'ok' : 'error' }))
  }

  return (
    <div className="min-h-full p-6 md:p-8 max-w-5xl mx-auto">
      <header className="mb-8 flex items-center gap-3 animate-fade-in">
        <div className="rounded-xl bg-amber-100 p-3"><Wrench className="h-6 w-6 text-amber-600" /></div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Herramientas</h1>
          <p className="text-sm text-slate-500">Diagnósticos y utilidades del sistema</p>
        </div>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TOOLS.map((tool, i) => {
          const status = results[tool.id]
          return (
            <div
              key={tool.id}
              className="glass-card p-5 flex flex-col gap-3 animate-slide-up"
              style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'both' }}
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl">{tool.icon}</span>
                {status === 'ok'      && <CheckCircle className="h-5 w-5 text-emerald-500" />}
                {status === 'error'   && <XCircle     className="h-5 w-5 text-red-500" />}
                {status === 'loading' && <Loader      className="h-5 w-5 text-primary-500 animate-spin" />}
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">{tool.label}</h3>
                <p className="text-sm text-slate-500 mt-0.5">{tool.desc}</p>
              </div>
              <button
                onClick={() => runTool(tool.id)}
                disabled={status === 'loading'}
                className="btn-outline text-xs py-1.5 justify-center disabled:opacity-50"
              >
                <Terminal className="h-3.5 w-3.5" />
                {status === 'loading' ? 'Ejecutando…' : 'Ejecutar'}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
