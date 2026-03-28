// ============================================================
//  FUNCIÓN 3 – Módulo de reportes y exportación
// ============================================================
import { useState } from 'react'
import { Layers, Filter, FileDown, RefreshCw } from 'lucide-react'
// =========================================================
// INTEGRATION POINT: Generación de reportes en el backend
// import http from '@/services/http.service'
// const getReport = (params) => http.get('/funcion3/report/', { params, responseType: 'blob' })
// =========================================================

const MOCK_DATA = [
  { id: 'RPT-001', nombre: 'Reporte Mensual',     tipo: 'PDF',   fecha: '2025-03-01', estado: 'Listo' },
  { id: 'RPT-002', nombre: 'Exportación Usuarios', tipo: 'CSV',  fecha: '2025-03-05', estado: 'Listo' },
  { id: 'RPT-003', nombre: 'Log de Auditoría',    tipo: 'XLSX',  fecha: '2025-03-10', estado: 'Procesando' },
  { id: 'RPT-004', nombre: 'Dashboard Semanal',   tipo: 'PDF',   fecha: '2025-03-15', estado: 'Listo' },
  { id: 'RPT-005', nombre: 'Métricas API',         tipo: 'JSON', fecha: '2025-03-20', estado: 'Error' },
]

const STATUS_STYLE = {
  Listo:       'bg-emerald-100 text-emerald-700',
  Procesando:  'bg-amber-100 text-amber-700',
  Error:       'bg-red-100 text-red-700',
}

const TYPE_COLOR = {
  PDF:  'bg-red-100 text-red-700',
  CSV:  'bg-green-100 text-green-700',
  XLSX: 'bg-emerald-100 text-emerald-700',
  JSON: 'bg-blue-100 text-blue-700',
}

export default function Funcion3() {
  const [filter, setFilter]     = useState('Todos')
  const [loading, setLoading]   = useState(false)
  const [generating, setGenerating] = useState(false)

  const tipos = ['Todos', 'PDF', 'CSV', 'XLSX', 'JSON']

  const filtered = filter === 'Todos'
    ? MOCK_DATA
    : MOCK_DATA.filter(r => r.tipo === filter)

  const handleGenerate = async () => {
    setGenerating(true)
    // =========================================================
    // INTEGRATION POINT: Generar nuevo reporte
    // const blob = await getReport({ tipo: filter, fecha: new Date().toISOString() })
    // const url = URL.createObjectURL(blob.data)
    // const a = document.createElement('a'); a.href = url; a.download = 'reporte.pdf'; a.click()
    // =========================================================
    await new Promise(r => setTimeout(r, 1800))
    setGenerating(false)
  }

  return (
    <div className="min-h-full p-6 md:p-8 max-w-5xl mx-auto">
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center gap-4 animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-indigo-100 p-3"><Layers className="h-6 w-6 text-indigo-600" /></div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Función 3</h1>
            <p className="text-sm text-slate-500">Gestión y exportación de reportes</p>
          </div>
        </div>
        <div className="sm:ml-auto flex gap-2">
          <button onClick={handleGenerate} disabled={generating} className="btn-primary disabled:opacity-60">
            {generating
              ? <><RefreshCw className="h-4 w-4 animate-spin" /> Generando…</>
              : <><FileDown className="h-4 w-4" /> Nuevo reporte</>
            }
          </button>
        </div>
      </header>

      {/* Filtro por tipo */}
      <div className="flex gap-2 mb-5 flex-wrap">
        <Filter className="h-4 w-4 text-slate-400 self-center" />
        {tipos.map(t => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all
              ${filter === t ? 'bg-primary-600 text-white shadow-btn' : 'glass-card text-slate-600 hover:bg-white'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tabla */}
      <div className="glass-card overflow-hidden animate-slide-up">
        <table className="w-full text-sm" aria-label="Lista de reportes">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/60">
              {['ID', 'Nombre', 'Tipo', 'Fecha', 'Estado', 'Acción'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.map(r => (
              <tr key={r.id} className="hover:bg-slate-50/70 transition-colors">
                <td className="px-4 py-3 font-mono text-xs text-slate-400">{r.id}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{r.nombre}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${TYPE_COLOR[r.tipo]}`}>{r.tipo}</span>
                </td>
                <td className="px-4 py-3 text-slate-500">{r.fecha}</td>
                <td className="px-4 py-3">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLE[r.estado]}`}>{r.estado}</span>
                </td>
                <td className="px-4 py-3">
                  {r.estado === 'Listo' && (
                    <button
                      onClick={() => {/* INTEGRATION POINT: descargar */}}
                      className="flex items-center gap-1 text-xs font-medium text-primary-600 hover:underline"
                    >
                      <FileDown className="h-3.5 w-3.5" />
                      Descargar
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="py-8 text-center text-sm text-slate-400">No hay reportes del tipo seleccionado</p>
        )}
      </div>
    </div>
  )
}
