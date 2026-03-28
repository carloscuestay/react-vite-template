// ============================================================
//  DASHBOARD – Métricas y KPIs del sistema
// ============================================================
import { LayoutDashboard, TrendingUp, TrendingDown, Activity } from 'lucide-react'
// =========================================================
// INTEGRATION POINT: Cargar métricas del backend
// import { useApi } from '@/hooks/useApi'
// import http from '@/services/http.service'
// const { data, execute } = useApi(() => http.get('/dashboard/metrics/').then(r => r.data))
// useEffect(() => { execute() }, [execute])
// =========================================================

const METRICS = [
  { label: 'Usuarios activos',   value: '1,284', change: '+12%', up: true,  icon: '👥', color: 'text-blue-600',    bg: 'bg-blue-50' },
  { label: 'Solicitudes hoy',    value: '9,371', change: '+7%',  up: true,  icon: '📊', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Errores detectados', value: '3',     change: '-80%', up: false, icon: '🐛', color: 'text-red-600',     bg: 'bg-red-50' },
  { label: 'Uptime',             value: '99.9%', change: '+0.1%',up: true,  icon: '⚡', color: 'text-violet-600',  bg: 'bg-violet-50' },
]

const RECENT = [
  { event: 'Usuario Juan Pérez inició sesión',        time: 'Hace 2 min',  type: 'info' },
  { event: 'Backup automático completado',             time: 'Hace 15 min', type: 'success' },
  { event: 'Error de conexión a la base de datos',    time: 'Hace 1 h',    type: 'error' },
  { event: 'Nueva integración con API activada',      time: 'Hace 3 h',    type: 'success' },
  { event: 'Configuración actualizada por Ana García', time: 'Hace 5 h',   type: 'info' },
]

const TYPE_STYLE = {
  info:    'bg-blue-100 text-blue-600',
  success: 'bg-emerald-100 text-emerald-600',
  error:   'bg-red-100 text-red-600',
}

const TYPE_DOT = {
  info:    'bg-blue-400',
  success: 'bg-emerald-400',
  error:   'bg-red-400',
}

export default function Dashboard() {
  return (
    <div className="min-h-full p-6 md:p-8 max-w-6xl mx-auto">
      <header className="mb-8 flex items-center gap-3 animate-fade-in">
        <div className="rounded-xl bg-emerald-100 p-3"><LayoutDashboard className="h-6 w-6 text-emerald-600" /></div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-sm text-slate-500">Resumen general de la plataforma</p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {METRICS.map((m, i) => (
          <div
            key={m.label}
            className="glass-card p-5 animate-slide-up"
            style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'both' }}
          >
            <div className={`inline-flex rounded-lg p-2 ${m.bg} mb-3`}>
              <span className="text-xl">{m.icon}</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">{m.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{m.label}</p>
            <div className={`mt-2 flex items-center gap-1 text-xs font-semibold ${m.up ? 'text-emerald-600' : 'text-red-500'}`}>
              {m.up ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
              {m.change} vs ayer
            </div>
          </div>
        ))}
      </div>

      {/* Gráfica placeholder + actividad */}
      <div className="grid lg:grid-cols-3 gap-6">

        {/* Gráfica (placeholder – conectar con Chart.js o Recharts) */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary-500" />
              Solicitudes (últimos 7 días)
            </h2>
            <span className="text-xs text-slate-400">Conecta una librería de gráficas</span>
          </div>
          {/* Barra simulada */}
          <div className="flex items-end gap-2 h-36">
            {[40, 65, 55, 80, 70, 90, 60].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-primary-500 to-primary-300 transition-all duration-500"
                  style={{ height: `${h}%` }}
                />
                <span className="text-[10px] text-slate-400">
                  {['L','M','X','J','V','S','D'][i]}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-400 text-center">
            {/* INTEGRATION POINT: Reemplazar con datos reales del backend */}
            ⚡ Datos de ejemplo – conectar con endpoint <code>/api/metrics/daily/</code>
          </p>
        </div>

        {/* Actividad reciente */}
        <div className="glass-card p-6">
          <h2 className="font-semibold text-slate-800 mb-4">Actividad reciente</h2>
          <ol className="space-y-3">
            {RECENT.map((e, i) => (
              <li key={i} className="flex gap-3 items-start">
                <div className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${TYPE_DOT[e.type]}`} />
                <div className="min-w-0">
                  <p className="text-sm text-slate-700 leading-snug">{e.event}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{e.time}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
