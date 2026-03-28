// ============================================================
//  ARCHIVO: src/components/pages/Permisos.jsx
//  Configuración de Permisos por Rol
// ============================================================
import { useState } from 'react'
import { ShieldCheck, Save, Info } from 'lucide-react'

// ── Definición de módulos y acciones ──────────────────────────
const MODULOS = [
  { key: 'dashboard',     label: 'Dashboard',       icon: '📊' },
  { key: 'administracion',label: 'Administración',   icon: '👥' },
  { key: 'configuracion', label: 'Configuración',    icon: '⚙️' },
  { key: 'herramientas',  label: 'Herramientas',     icon: '🔧' },
  { key: 'moneda',        label: 'Moneda',           icon: '💰' },
  { key: 'permisos',      label: 'Permisos',         icon: '🛡️' },
  { key: 'funcion1',      label: 'Función 1',        icon: '⚡' },
  { key: 'funcion2',      label: 'Función 2',        icon: '⭐' },
  { key: 'funcion3',      label: 'Función 3',        icon: '📦' },
]

const ACCIONES = ['ver', 'crear', 'editar', 'eliminar']

const ROLES = ['Administrador', 'Editor', 'Visualizador']

// Permisos por defecto
const DEFAULT_PERMISOS = {
  Administrador: Object.fromEntries(
    MODULOS.map(m => [m.key, Object.fromEntries(ACCIONES.map(a => [a, true]))])
  ),
  Editor: Object.fromEntries(
    MODULOS.map(m => [m.key, { ver: true, crear: true, editar: true, eliminar: false }])
  ),
  Visualizador: Object.fromEntries(
    MODULOS.map(m => [m.key, { ver: true, crear: false, editar: false, eliminar: false }])
  ),
}

const ACCION_COLOR = {
  ver:      'text-blue-600',
  crear:    'text-emerald-600',
  editar:   'text-amber-600',
  eliminar: 'text-red-600',
}

const ACCION_BG = {
  ver:      'bg-blue-50 border-blue-200',
  crear:    'bg-emerald-50 border-emerald-200',
  editar:   'bg-amber-50 border-amber-200',
  eliminar: 'bg-red-50 border-red-200',
}

export default function Permisos() {
  const [rolActivo,  setRolActivo]  = useState('Administrador')
  const [permisos,   setPermisos]   = useState(DEFAULT_PERMISOS)
  const [saved,      setSaved]      = useState(false)

  const toggle = (modulo, accion) => {
    setPermisos(prev => ({
      ...prev,
      [rolActivo]: {
        ...prev[rolActivo],
        [modulo]: {
          ...prev[rolActivo][modulo],
          [accion]: !prev[rolActivo][modulo][accion],
        },
      },
    }))
  }

  const toggleModulo = (modulo) => {
    const allOn = ACCIONES.every(a => permisos[rolActivo][modulo][a])
    setPermisos(prev => ({
      ...prev,
      [rolActivo]: {
        ...prev[rolActivo],
        [modulo]: Object.fromEntries(ACCIONES.map(a => [a, !allOn])),
      },
    }))
  }

  const handleSave = () => {
    // =========================================================
    // INTEGRATION POINT: Guardar permisos en backend
    // DJANGO:  POST /api/permissions/   Body: { role, permissions: permisos[rolActivo] }
    // LARAVEL: POST /api/permissions
    // .NET:    POST /api/permissions
    // =========================================================
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const currentPerms = permisos[rolActivo]
  const totalActivos = MODULOS.reduce((acc, m) =>
    acc + ACCIONES.filter(a => currentPerms[m.key][a]).length, 0)

  return (
    <div className="min-h-full p-6 md:p-8 max-w-6xl mx-auto">

      {/* Header */}
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center gap-4 animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-100 p-3">
            <ShieldCheck className="h-6 w-6 text-violet-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Permisos</h1>
            <p className="text-sm text-slate-500">Configura el acceso por rol a cada módulo</p>
          </div>
        </div>
        <div className="sm:ml-auto">
          <button onClick={handleSave} className="btn-primary">
            <Save className="h-4 w-4" />
            {saved ? '¡Guardado!' : 'Guardar permisos'}
          </button>
        </div>
      </header>

      {/* Selector de Rol */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {ROLES.map(rol => {
          const counts = {
            Administrador: { color: 'bg-violet-600', light: 'bg-violet-50 border-violet-300 text-violet-700' },
            Editor:        { color: 'bg-blue-600',   light: 'bg-blue-50 border-blue-300 text-blue-700' },
            Visualizador:  { color: 'bg-slate-500',  light: 'bg-slate-50 border-slate-300 text-slate-700' },
          }
          const isActive = rolActivo === rol
          return (
            <button
              key={rol}
              onClick={() => setRolActivo(rol)}
              className={`px-5 py-2.5 rounded-xl border font-semibold text-sm transition-all
                ${isActive
                  ? `${counts[rol].light} shadow-md`
                  : 'glass-card text-slate-500 hover:bg-white border-transparent'}`}
            >
              {rol === 'Administrador' ? '👑' : rol === 'Editor' ? '✏️' : '👁️'} {rol}
            </button>
          )
        })}
      </div>

      {/* Info del rol seleccionado */}
      <div className="glass-card p-4 mb-6 flex items-center gap-3">
        <Info className="h-4 w-4 text-primary-500 shrink-0" />
        <p className="text-sm text-slate-600">
          El rol <strong>{rolActivo}</strong> tiene actualmente{' '}
          <strong className="text-primary-600">{totalActivos}</strong> de{' '}
          {MODULOS.length * ACCIONES.length} permisos activados.
        </p>
      </div>

      {/* Tabla de permisos */}
      <div className="glass-card overflow-hidden animate-slide-up">

        {/* Header tabla */}
        <div className="grid grid-cols-5 gap-0 border-b border-slate-100 bg-slate-50/80 px-4 py-3">
          <div className="col-span-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Módulo</p>
          </div>
          {ACCIONES.map(a => (
            <div key={a} className="flex justify-center">
              <p className={`text-xs font-semibold uppercase tracking-wide ${ACCION_COLOR[a]}`}>
                {a}
              </p>
            </div>
          ))}
        </div>

        {/* Filas */}
        {MODULOS.map((modulo, i) => {
          const allOn = ACCIONES.every(a => currentPerms[modulo.key][a])
          return (
            <div
              key={modulo.key}
              className={`grid grid-cols-5 gap-0 px-4 py-3 items-center
                ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}
                hover:bg-primary-50/40 transition-colors`}
            >
              {/* Nombre módulo */}
              <div className="col-span-1 flex items-center gap-2">
                <button
                  onClick={() => toggleModulo(modulo.key)}
                  title={allOn ? 'Desactivar todos' : 'Activar todos'}
                  className={`h-4 w-4 rounded border-2 flex items-center justify-center transition-all
                    ${allOn ? 'bg-primary-600 border-primary-600' : 'border-slate-300 hover:border-primary-400'}`}
                >
                  {allOn && <span className="text-white text-[10px] leading-none">✓</span>}
                </button>
                <span className="text-base">{modulo.icon}</span>
                <span className="text-sm font-medium text-slate-700">{modulo.label}</span>
              </div>

              {/* Checkboxes por acción */}
              {ACCIONES.map(accion => (
                <div key={accion} className="flex justify-center">
                  <button
                    onClick={() => toggle(modulo.key, accion)}
                    aria-label={`${accion} en ${modulo.label}`}
                    aria-pressed={currentPerms[modulo.key][accion]}
                    className={`h-8 w-8 rounded-lg border-2 flex items-center justify-center
                      transition-all duration-150 hover:scale-110
                      ${currentPerms[modulo.key][accion]
                        ? `${ACCION_BG[accion]} ${ACCION_COLOR[accion]} border-current`
                        : 'border-slate-200 text-slate-200 hover:border-slate-300'}`}
                  >
                    {currentPerms[modulo.key][accion]
                      ? <span className="text-sm font-bold">✓</span>
                      : <span className="text-xs">—</span>
                    }
                  </button>
                </div>
              ))}
            </div>
          )
        })}
      </div>

      {/* Leyenda */}
      <div className="mt-4 flex flex-wrap gap-3">
        {ACCIONES.map(a => (
          <div key={a} className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium ${ACCION_BG[a]} ${ACCION_COLOR[a]}`}>
            <span className="font-bold">✓</span> {a.charAt(0).toUpperCase() + a.slice(1)}
          </div>
        ))}
      </div>
    </div>
  )
}
