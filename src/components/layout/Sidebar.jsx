// ============================================================
//  SIDEBAR – Menú lateral de navegación
// ============================================================
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { NAV_ITEMS, APP_NAME, ROUTES } from '@/utils/constants'
import {
  Home, LayoutDashboard, Users, Settings, Wrench,
  Zap, Star, Layers, LogOut
} from 'lucide-react'

const ICON_MAP = { Home, LayoutDashboard, Users, Settings, Wrench, Zap, Star, Layers }

function NavIcon({ name }) {
  const Icon = ICON_MAP[name]
  return Icon ? <Icon className="h-5 w-5 shrink-0" /> : <span className="h-5 w-5" />
}

export default function Sidebar({ open, onClose }) {
  const { logout } = useAuth()
  const navigate   = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate(ROUTES.LOGIN)
  }

  return (
    <>
      {/* Overlay móvil */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/30 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-40 flex h-full w-64 flex-col
          border-r border-white/60 bg-white/80 backdrop-blur-md shadow-glass
          transition-transform duration-300 ease-in-out
          lg:static lg:translate-x-0
          ${open ? 'translate-x-0' : '-translate-x-full'}
        `}
        aria-label="Navegación principal"
      >
        {/* Logo en sidebar */}
        <div className="flex h-16 items-center gap-3 border-b border-white/60 px-5">
          <span className="text-2xl">⚛️</span>
          <span className="font-display font-bold text-primary-700 text-base">{APP_NAME}</span>
        </div>

        {/* Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <p className="px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">
            Menú
          </p>
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.key}
              to={item.path}
              end={item.path === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              <NavIcon name={item.icon} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Logout al fondo */}
        <div className="border-t border-white/60 p-3">
          <button
            onClick={handleLogout}
            className="nav-link w-full text-red-500 hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="h-5 w-5 shrink-0" />
            Salir
          </button>
        </div>
      </aside>
    </>
  )
}
