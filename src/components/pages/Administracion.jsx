// ============================================================
//  ADMINISTRACIÓN – Gestión de usuarios y roles
// ============================================================
import { useState } from 'react'
import { Users, Search, UserPlus, Shield, Trash2, Edit2 } from 'lucide-react'
// =========================================================
// INTEGRATION POINT: Importar servicio de administración
// import { adminService } from '@/services/api'
// import { useApi } from '@/hooks/useApi'
// =========================================================

const MOCK_USERS = [
  { id: 1, name: 'Ana García',    email: 'ana@empresa.com',   role: 'Administrador', status: 'activo',    avatar: 'AG' },
  { id: 2, name: 'Juan Pérez',    email: 'juan@empresa.com',  role: 'Editor',        status: 'activo',    avatar: 'JP' },
  { id: 3, name: 'María López',   email: 'maria@empresa.com', role: 'Visualizador',  status: 'inactivo',  avatar: 'ML' },
  { id: 4, name: 'Carlos Ruiz',   email: 'carlos@empresa.com',role: 'Editor',        status: 'activo',    avatar: 'CR' },
  { id: 5, name: 'Sofía Martín',  email: 'sofia@empresa.com', role: 'Administrador', status: 'pendiente', avatar: 'SM' },
]

const STATUS_STYLE = {
  activo:    'bg-emerald-100 text-emerald-700',
  inactivo:  'bg-slate-100 text-slate-500',
  pendiente: 'bg-amber-100 text-amber-700',
}

const ROLE_STYLE = {
  Administrador: 'bg-violet-100 text-violet-700',
  Editor:        'bg-blue-100 text-blue-700',
  Visualizador:  'bg-slate-100 text-slate-600',
}

export default function Administracion() {
  const [search, setSearch]     = useState('')
  const [selected, setSelected] = useState(null)

  const filtered = MOCK_USERS.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-full p-6 md:p-8 max-w-6xl mx-auto">
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center gap-4 animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-100 p-3"><Users className="h-6 w-6 text-violet-600" /></div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Administración</h1>
            <p className="text-sm text-slate-500">Gestión de usuarios y permisos</p>
          </div>
        </div>
        <div className="sm:ml-auto">
          <button className="btn-primary">
            <UserPlus className="h-4 w-4" />
            Nuevo usuario
          </button>
        </div>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total usuarios', value: MOCK_USERS.length, icon: '👥', color: 'text-blue-600' },
          { label: 'Activos',        value: MOCK_USERS.filter(u => u.status === 'activo').length, icon: '✅', color: 'text-emerald-600' },
          { label: 'Pendientes',     value: MOCK_USERS.filter(u => u.status === 'pendiente').length, icon: '⏳', color: 'text-amber-600' },
        ].map(s => (
          <div key={s.label} className="glass-card p-4 text-center">
            <span className="text-2xl">{s.icon}</span>
            <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
            <p className="text-xs text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          type="search"
          placeholder="Buscar usuario…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="input-field pl-9"
        />
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden animate-slide-up">
        <table className="w-full text-sm" role="table" aria-label="Lista de usuarios">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/60">
              {['Usuario', 'Correo', 'Rol', 'Estado', 'Acciones'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.map(user => (
              <tr key={user.id} className="hover:bg-slate-50/70 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xs font-bold">
                      {user.avatar}
                    </div>
                    <span className="font-medium text-slate-800">{user.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-500">{user.email}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${ROLE_STYLE[user.role]}`}>
                    <Shield className="h-3 w-3" />
                    {user.role}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLE[user.status]}`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <button aria-label={`Editar ${user.name}`} className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button aria-label={`Eliminar ${user.name}`} className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="py-8 text-center text-slate-400">No se encontraron usuarios</p>
        )}
      </div>
    </div>
  )
}
