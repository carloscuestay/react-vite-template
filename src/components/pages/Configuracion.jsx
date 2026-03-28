// ============================================================
//  CONFIGURACIÓN – Página de ajustes del sistema
// ============================================================
import { useState } from 'react'
import { Settings, Save, RefreshCw } from 'lucide-react'
// =========================================================
// INTEGRATION POINT: Importar servicio de configuración
// import { configService } from '@/services/api'
// import { useApi } from '@/hooks/useApi'
// =========================================================

const TABS = ['General', 'Seguridad', 'Notificaciones', 'Integraciones']

export default function Configuracion() {
  const [activeTab, setActiveTab] = useState('General')
  const [saved, setSaved]         = useState(false)
  const [form, setForm]           = useState({
    appName:    'Mi Aplicación',
    language:   'es',
    timezone:   'America/Bogota',
    theme:      'light',
    twoFactor:  false,
    emailNotif: true,
    pushNotif:  false,
  })

  // =========================================================
  // INTEGRATION POINT: Cargar/guardar configuración
  // const { execute: saveConfig, loading } = useApi(configService.create)
  // =========================================================

  const handleSave = async (e) => {
    e.preventDefault()
    // INTEGRATION: await saveConfig(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const set = (key) => (e) =>
    setForm(f => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  return (
    <div className="min-h-full p-6 md:p-8 max-w-4xl mx-auto">
      <header className="mb-8 flex items-center gap-3 animate-fade-in">
        <div className="rounded-xl bg-blue-100 p-3"><Settings className="h-6 w-6 text-blue-600" /></div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Configuración</h1>
          <p className="text-sm text-slate-500">Ajusta los parámetros globales del sistema</p>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 glass-card p-1 w-fit">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all
              ${activeTab === tab ? 'bg-white shadow text-primary-700' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <form onSubmit={handleSave} className="glass-card p-6 space-y-6 animate-slide-up">
        {activeTab === 'General' && (
          <>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nombre de la app</label>
                <input className="input-field" value={form.appName} onChange={set('appName')} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Idioma</label>
                <select className="input-field" value={form.language} onChange={set('language')}>
                  <option value="es">Español</option>
                  <option value="en">English</option>
                  <option value="pt">Português</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Zona horaria</label>
                <select className="input-field" value={form.timezone} onChange={set('timezone')}>
                  <option value="America/Bogota">America/Bogotá (UTC-5)</option>
                  <option value="America/New_York">America/New_York (UTC-5)</option>
                  <option value="Europe/Madrid">Europe/Madrid (UTC+1)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tema</label>
                <select className="input-field" value={form.theme} onChange={set('theme')}>
                  <option value="light">Claro</option>
                  <option value="dark">Oscuro</option>
                  <option value="system">Sistema</option>
                </select>
              </div>
            </div>
          </>
        )}
        {activeTab === 'Seguridad' && (
          <div className="space-y-4">
            <label className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
              <input type="checkbox" checked={form.twoFactor} onChange={set('twoFactor')} className="h-4 w-4 text-primary-600 rounded" />
              <div>
                <p className="font-medium text-slate-800">Autenticación de dos factores</p>
                <p className="text-sm text-slate-500">Agrega una capa extra de seguridad a tu cuenta</p>
              </div>
            </label>
          </div>
        )}
        {activeTab === 'Notificaciones' && (
          <div className="space-y-4">
            {[
              { key: 'emailNotif', label: 'Notificaciones por email', desc: 'Recibe alertas en tu correo' },
              { key: 'pushNotif',  label: 'Notificaciones push',      desc: 'Alertas en el navegador' },
            ].map(n => (
              <label key={n.key} className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                <input type="checkbox" checked={form[n.key]} onChange={set(n.key)} className="h-4 w-4 text-primary-600 rounded" />
                <div>
                  <p className="font-medium text-slate-800">{n.label}</p>
                  <p className="text-sm text-slate-500">{n.desc}</p>
                </div>
              </label>
            ))}
          </div>
        )}
        {activeTab === 'Integraciones' && (
          <div className="space-y-3">
            {['Django REST', 'Laravel API', '.NET Web API'].map(b => (
              <div key={b} className="flex items-center justify-between p-4 rounded-xl border border-slate-200">
                <div>
                  <p className="font-medium text-slate-800">{b}</p>
                  <p className="text-xs text-slate-400">Configura la URL del backend en .env</p>
                </div>
                <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-medium">Soportado</span>
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button type="submit" className="btn-primary">
            <Save className="h-4 w-4" />
            {saved ? '¡Guardado!' : 'Guardar cambios'}
          </button>
          <button type="button" onClick={() => window.location.reload()} className="btn-ghost">
            <RefreshCw className="h-4 w-4" />
            Restablecer
          </button>
        </div>
      </form>
    </div>
  )
}
