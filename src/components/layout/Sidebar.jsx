// ============================================================
//  SIDEBAR – Menú lateral de navegación
// ============================================================
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { NAV_ITEMS, APP_NAME, ROUTES } from '@/utils/constants'
import {
  Home, LayoutDashboard, Users, Settings, Wrench,
  Zap, Star, Layers, LogOut, ShieldCheck, DollarSign
} from 'lucide-react'

const AILogoIcon = () => (
  <svg width="26" height="26" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="slg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#a78bfa"/>
        <stop offset="100%" stopColor="#6366f1"/>
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="12" fill="#0f0c29"/>
    <g stroke="#818cf8" strokeWidth="1.1" opacity="0.55">
      <line x1="12" y1="13" x2="24" y2="9"/><line x1="24" y1="9" x2="36" y2="13"/>
      <line x1="12" y1="13" x2="24" y2="24"/><line x1="24" y1="9" x2="24" y2="24"/>
      <line x1="36" y1="13" x2="24" y2="24"/><line x1="9" y1="26" x2="24" y2="24"/>
      <line x1="39" y1="26" x2="24" y2="24"/><line x1="24" y1="24" x2="15" y2="38"/>
      <line x1="24" y1="24" x2="33" y2="38"/>
    </g>
    <circle cx="12" cy="13" r="3" fill="url(#slg)" opacity="0.9"/>
    <circle cx="24" cy="9"  r="3" fill="url(#slg)" opacity="0.9"/>
    <circle cx="36" cy="13" r="3" fill="url(#slg)" opacity="0.9"/>
    <circle cx="9"  cy="26" r="2.8" fill="url(#slg)" opacity="0.85"/>
    <circle cx="39" cy="26" r="2.8" fill="url(#slg)" opacity="0.85"/>
    <circle cx="15" cy="38" r="3" fill="url(#slg)" opacity="0.9"/>
    <circle cx="33" cy="38" r="3" fill="url(#slg)" opacity="0.9"/>
    <circle cx="24" cy="24" r="6.5" fill="#1e1b4b"/>
    <circle cx="24" cy="24" r="4.5" fill="url(#slg)"/>
  </svg>
)

const ICON_MAP = { Home, LayoutDashboard, Users, Settings, Wrench, Zap, Star, Layers, ShieldCheck, DollarSign }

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
          <AILogoIcon />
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
