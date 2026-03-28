// ============================================================
//  ARCHIVO: src/components/pages/UsuarioModal.jsx
//  Modal de Agregar / Editar Usuario
// ============================================================
import { useState, useEffect } from 'react'
import { X, User, Mail, Shield, Eye, EyeOff, Save } from 'lucide-react'

const ROLES = ['Administrador', 'Editor', 'Visualizador']

const EMPTY_FORM = {
  name:     '',
  email:    '',
  role:     'Visualizador',
  status:   'activo',
  password: '',
  confirm:  '',
}

export default function UsuarioModal({ open, onClose, onSave, usuario = null }) {
  const [form,    setForm]    = useState(EMPTY_FORM)
  const [errors,  setErrors]  = useState({})
  const [showPwd, setShowPwd] = useState(false)
  const isEdit = Boolean(usuario)

  // Cargar datos cuando es edición
  useEffect(() => {
    if (usuario) {
      setForm({ ...EMPTY_FORM, ...usuario, password: '', confirm: '' })
    } else {
      setForm(EMPTY_FORM)
    }
    setErrors({})
  }, [usuario, open])

  const set = (key) => (e) =>
    setForm(f => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const errs = {}
    if (!form.name.trim())              errs.name     = 'El nombre es requerido'
    if (!form.email.includes('@'))      errs.email    = 'Email inválido'
    if (!isEdit && !form.password)      errs.password = 'La contraseña es requerida'
    if (!isEdit && form.password !== form.confirm)
                                        errs.confirm  = 'Las contraseñas no coinciden'
    if (!isEdit && form.password.length < 8)
                                        errs.password = 'Mínimo 8 caracteres'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    // =========================================================
    // INTEGRATION POINT: Guardar usuario en backend
    // DJANGO:  POST/PUT /api/users/
    // LARAVEL: POST/PUT /api/users
    // .NET:    POST/PUT /api/users
    // =========================================================
    onSave({ ...form, id: usuario?.id || Date.now() })
    onClose()
  }

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEdit ? 'Editar usuario' : 'Agregar usuario'}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative glass-card w-full max-w-lg p-6 animate-slide-up shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-primary-100 p-2">
              <User className="h-5 w-5 text-primary-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                {isEdit ? 'Editar Usuario' : 'Nuevo Usuario'}
              </h2>
              <p className="text-xs text-slate-400">
                {isEdit ? 'Modifica los datos del usuario' : 'Completa el formulario para agregar'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar modal"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4">

          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Nombre completo <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Ana García"
                value={form.name}
                onChange={set('name')}
                className={`input-field pl-9 ${errors.name ? 'border-red-400 focus:ring-red-300' : ''}`}
              />
            </div>
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Correo electrónico <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="email"
                placeholder="ana@empresa.com"
                value={form.email}
                onChange={set('email')}
                className={`input-field pl-9 ${errors.email ? 'border-red-400 focus:ring-red-300' : ''}`}
              />
            </div>
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>

          {/* Rol y Estado */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                <span className="flex items-center gap-1"><Shield className="h-3.5 w-3.5" /> Rol</span>
              </label>
              <select value={form.role} onChange={set('role')} className="input-field">
                {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Estado</label>
              <select value={form.status} onChange={set('status')} className="input-field">
                <option value="activo">Activo</option>
                <option value="inactivo">Inactivo</option>
                <option value="pendiente">Pendiente</option>
              </select>
            </div>
          </div>

          {/* Contraseña (solo en creación o si se quiere cambiar) */}
          {!isEdit && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Contraseña <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPwd ? 'text' : 'password'}
                    placeholder="Mínimo 8 caracteres"
                    value={form.password}
                    onChange={set('password')}
                    className={`input-field pr-10 ${errors.password ? 'border-red-400' : ''}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Confirmar contraseña <span className="text-red-500">*</span>
                </label>
                <input
                  type={showPwd ? 'text' : 'password'}
                  placeholder="Repite la contraseña"
                  value={form.confirm}
                  onChange={set('confirm')}
                  className={`input-field ${errors.confirm ? 'border-red-400' : ''}`}
                />
                {errors.confirm && <p className="text-xs text-red-500 mt-1">{errors.confirm}</p>}
              </div>
            </>
          )}

          {/* Botones */}
          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-primary flex-1 justify-center">
              <Save className="h-4 w-4" />
              {isEdit ? 'Guardar cambios' : 'Crear usuario'}
            </button>
            <button type="button" onClick={onClose} className="btn-ghost px-6">
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
