// ============================================================
//  ARCHIVO: src/components/pages/Moneda.jsx
//  Configuración de Moneda y Formatos Numéricos
// ============================================================
import { useState } from 'react'
import { DollarSign, Save, RefreshCw, Eye } from 'lucide-react'

const MONEDAS = [
  { code: 'COP', name: 'Peso colombiano',   symbol: '$',  decimals: 0,  separator: '.', decimal: ',' },
  { code: 'USD', name: 'Dólar americano',   symbol: '$',  decimals: 2,  separator: ',', decimal: '.' },
  { code: 'EUR', name: 'Euro',              symbol: '€',  decimals: 2,  separator: '.', decimal: ',' },
  { code: 'MXN', name: 'Peso mexicano',     symbol: '$',  decimals: 2,  separator: ',', decimal: '.' },
  { code: 'BRL', name: 'Real brasileño',    symbol: 'R$', decimals: 2,  separator: '.', decimal: ',' },
  { code: 'ARS', name: 'Peso argentino',    symbol: '$',  decimals: 2,  separator: '.', decimal: ',' },
  { code: 'CLP', name: 'Peso chileno',      symbol: '$',  decimals: 0,  separator: '.', decimal: ',' },
  { code: 'PEN', name: 'Sol peruano',       symbol: 'S/', decimals: 2,  separator: ',', decimal: '.' },
  { code: 'GBP', name: 'Libra esterlina',   symbol: '£',  decimals: 2,  separator: ',', decimal: '.' },
  { code: 'JPY', name: 'Yen japonés',       symbol: '¥',  decimals: 0,  separator: ',', decimal: '.' },
]

const POSICIONES = ['Antes del número', 'Después del número']
const FORMATOS_FECHA = ['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD']

function formatNumber(value, moneda, config) {
  const num = parseFloat(value) || 0
  const fixed = num.toFixed(moneda.decimals)
  const [intPart, decPart] = fixed.split('.')
  const intFormatted = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, moneda.separator)
  const result = decPart !== undefined ? `${intFormatted}${moneda.decimal}${decPart}` : intFormatted
  const withSymbol = config.posicion === 'Antes del número'
    ? `${moneda.symbol} ${result}`
    : `${result} ${moneda.symbol}`
  return withSymbol
}

export default function Moneda() {
  const [config, setConfig] = useState({
    monedaCode:   'COP',
    posicion:     'Antes del número',
    formatoFecha: 'DD/MM/YYYY',
    tasaCambio:   '',
    monedaBase:   'USD',
    ivaActivo:    true,
    ivaPorcentaje:'19',
  })
  const [saved, setSaved] = useState(false)

  const monedaActual = MONEDAS.find(m => m.code === config.monedaCode) || MONEDAS[0]
  const set = (key) => (e) =>
    setConfig(c => ({ ...c, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const handleSave = () => {
    // =========================================================
    // INTEGRATION POINT: Guardar configuración de moneda
    // DJANGO:  POST /api/config/moneda/   Body: config
    // LARAVEL: POST /api/config/moneda
    // .NET:    POST /api/config/moneda
    // =========================================================
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  // Preview de formatos
  const ejemplos = [1234567.89, 0.5, 1000, 99999999]

  return (
    <div className="min-h-full p-6 md:p-8 max-w-5xl mx-auto">

      {/* Header */}
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center gap-4 animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-emerald-100 p-3">
            <DollarSign className="h-6 w-6 text-emerald-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Moneda</h1>
            <p className="text-sm text-slate-500">Configura formatos de moneda y valores numéricos</p>
          </div>
        </div>
        <div className="sm:ml-auto flex gap-2">
          <button onClick={() => setConfig({ monedaCode:'COP', posicion:'Antes del número', formatoFecha:'DD/MM/YYYY', tasaCambio:'', monedaBase:'USD', ivaActivo:true, ivaPorcentaje:'19' })} className="btn-ghost">
            <RefreshCw className="h-4 w-4" />
            Restablecer
          </button>
          <button onClick={handleSave} className="btn-primary">
            <Save className="h-4 w-4" />
            {saved ? '¡Guardado!' : 'Guardar'}
          </button>
        </div>
      </header>

      <div className="grid lg:grid-cols-3 gap-6">

        {/* ── Columna configuración ──────────────────────────── */}
        <div className="lg:col-span-2 space-y-5">

          {/* Selección de moneda */}
          <div className="glass-card p-5 animate-slide-up">
            <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              💱 Moneda principal
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Moneda</label>
                <select value={config.monedaCode} onChange={set('monedaCode')} className="input-field">
                  {MONEDAS.map(m => (
                    <option key={m.code} value={m.code}>
                      {m.code} — {m.name} ({m.symbol})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Posición del símbolo</label>
                <select value={config.posicion} onChange={set('posicion')} className="input-field">
                  {POSICIONES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
            </div>

            {/* Info de la moneda seleccionada */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { label: 'Símbolo',       value: monedaActual.symbol },
                { label: 'Decimales',     value: monedaActual.decimals },
                { label: 'Separador mil', value: `"${monedaActual.separator}"` },
              ].map(info => (
                <div key={info.label} className="rounded-lg bg-slate-50 border border-slate-100 p-3 text-center">
                  <p className="text-xl font-bold text-primary-600">{info.value}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{info.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Fecha y IVA */}
          <div className="glass-card p-5">
            <h2 className="font-semibold text-slate-800 mb-4">📅 Formato de fecha e impuesto</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Formato de fecha</label>
                <select value={config.formatoFecha} onChange={set('formatoFecha')} className="input-field">
                  {FORMATOS_FECHA.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
                <p className="text-xs text-slate-400 mt-1">
                  Ejemplo: {config.formatoFecha === 'DD/MM/YYYY' ? '28/03/2025' : config.formatoFecha === 'MM/DD/YYYY' ? '03/28/2025' : '2025-03-28'}
                </p>
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                  <input
                    type="checkbox"
                    checked={config.ivaActivo}
                    onChange={set('ivaActivo')}
                    className="h-4 w-4 text-primary-600 rounded"
                  />
                  IVA / Impuesto activo
                </label>
                {config.ivaActivo && (
                  <div className="relative">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={config.ivaPorcentaje}
                      onChange={set('ivaPorcentaje')}
                      className="input-field pr-10"
                      placeholder="19"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">%</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Tasa de cambio */}
          <div className="glass-card p-5">
            <h2 className="font-semibold text-slate-800 mb-4">🔄 Tasa de cambio</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Moneda base</label>
                <select value={config.monedaBase} onChange={set('monedaBase')} className="input-field">
                  {MONEDAS.map(m => <option key={m.code} value={m.code}>{m.code}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Tasa 1 {config.monedaBase} = ? {config.monedaCode}
                </label>
                <input
                  type="number"
                  step="0.0001"
                  min="0"
                  value={config.tasaCambio}
                  onChange={set('tasaCambio')}
                  className="input-field"
                  placeholder={config.monedaCode === 'COP' ? 'Ej: 4200' : 'Ej: 1.08'}
                />
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-2">
              {/* INTEGRATION POINT: Puedes obtener tasas en tiempo real de una API como exchangerate-api.com */}
              💡 Integra una API de tasas para actualización automática
            </p>
          </div>
        </div>

        {/* ── Columna preview ───────────────────────────────── */}
        <div className="space-y-5">
          <div className="glass-card p-5 animate-slide-up" style={{ animationDelay: '100ms' }}>
            <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Eye className="h-4 w-4 text-primary-500" />
              Vista previa
            </h2>
            <div className="space-y-3">
              {ejemplos.map((num, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg bg-slate-50 border border-slate-100 px-3 py-2.5">
                  <span className="text-xs text-slate-400">{num.toLocaleString()}</span>
                  <span className="font-mono font-semibold text-sm text-primary-700">
                    {formatNumber(num, monedaActual, config)}
                  </span>
                </div>
              ))}
            </div>

            {/* Preview con IVA */}
            {config.ivaActivo && (
              <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-200 p-3">
                <p className="text-xs font-semibold text-emerald-700 mb-2">Con IVA ({config.ivaPorcentaje}%)</p>
                {[100000, 500000].map(num => {
                  const conIva = num * (1 + parseFloat(config.ivaPorcentaje || 0) / 100)
                  return (
                    <div key={num} className="flex justify-between text-xs text-emerald-800">
                      <span>{formatNumber(num, monedaActual, config)}</span>
                      <span className="font-bold">→ {formatNumber(conIva, monedaActual, config)}</span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Resumen config */}
          <div className="glass-card p-5">
            <h3 className="font-semibold text-slate-700 mb-3 text-sm">📋 Configuración activa</h3>
            <div className="space-y-2">
              {[
                ['Moneda',   `${monedaActual.code} – ${monedaActual.name}`],
                ['Símbolo',  monedaActual.symbol],
                ['Decimales',monedaActual.decimals],
                ['Fecha',    config.formatoFecha],
                ['IVA',      config.ivaActivo ? `${config.ivaPorcentaje}%` : 'No aplica'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between text-xs">
                  <span className="text-slate-400">{k}</span>
                  <span className="font-semibold text-slate-700">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
