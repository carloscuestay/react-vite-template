// ============================================================
//  FUNCIÓN 1 – Módulo personalizable
// ============================================================
import { useState } from 'react'
import { Zap, Send, Download } from 'lucide-react'
// =========================================================
// INTEGRATION POINT: Conectar con tu lógica de negocio
// import { createApiService } from '@/services/api'
// const funcion1Service = createApiService('funcion1')
// =========================================================

export default function Funcion1() {
  const [input, setInput]   = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    // =========================================================
    // INTEGRATION POINT: Llamar al backend
    // DJANGO: POST /api/funcion1/   Body: { input }
    // LARAVEL: POST /api/funcion1   Body: { input }
    // .NET:    POST /api/funcion1   Body: { input }
    // =========================================================
    await new Promise(r => setTimeout(r, 1000))
    setResult(`Resultado procesado para: "${input}" — ${new Date().toLocaleTimeString()}`)
    setLoading(false)
  }

  return (
    <div className="min-h-full p-6 md:p-8 max-w-3xl mx-auto">
      <header className="mb-8 flex items-center gap-3 animate-fade-in">
        <div className="rounded-xl bg-sky-100 p-3"><Zap className="h-6 w-6 text-sky-600" /></div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Función 1</h1>
          <p className="text-sm text-slate-500">Módulo personalizable · Conecta tu backend aquí</p>
        </div>
      </header>

      <div className="glass-card p-6 space-y-5 animate-slide-up">
        <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 text-sm text-sky-700">
          💡 <strong>Tip de integración:</strong> Reemplaza este formulario con tu lógica de negocio.
          Mira los comentarios <code>// INTEGRATION POINT</code> en el código.
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Parámetro de entrada
            </label>
            <textarea
              rows={4}
              placeholder="Ingresa los datos para procesar…"
              value={input}
              onChange={e => setInput(e.target.value)}
              className="input-field resize-none"
              required
            />
          </div>
          <div className="flex gap-3">
            <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50">
              <Send className="h-4 w-4" />
              {loading ? 'Procesando…' : 'Ejecutar'}
            </button>
          </div>
        </form>

        {result && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 animate-fade-in">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold text-emerald-700">✅ Resultado</p>
              <button
                onClick={() => navigator.clipboard.writeText(result)}
                className="text-xs text-emerald-600 hover:underline flex items-center gap-1"
              >
                <Download className="h-3 w-3" /> Copiar
              </button>
            </div>
            <pre className="text-sm text-emerald-800 whitespace-pre-wrap break-words font-mono">{result}</pre>
          </div>
        )}
      </div>
    </div>
  )
}
