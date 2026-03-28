// ============================================================
//  NAVBAR – Barra de navegación superior
// ============================================================
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { NAV_ITEMS, APP_NAME, ROUTES } from '@/utils/constants'
import {
  Home, LayoutDashboard, Users, Settings, Wrench,
  Zap, Star, Layers, LogOut, Menu, X, Bell, ChevronDown, ShieldCheck, DollarSign
} from 'lucide-react'

const AILogoIcon = () => (
  <svg width="28" height="28" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="nlg" x1="0%" y1="0%" x2="100%" y2="100%">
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
    <circle cx="12" cy="13" r="3" fill="url(#nlg)" opacity="0.9"/>
    <circle cx="24" cy="9"  r="3" fill="url(#nlg)" opacity="0.9"/>
    <circle cx="36" cy="13" r="3" fill="url(#nlg)" opacity="0.9"/>
    <circle cx="9"  cy="26" r="2.8" fill="url(#nlg)" opacity="0.85"/>
    <circle cx="39" cy="26" r="2.8" fill="url(#nlg)" opacity="0.85"/>
    <circle cx="15" cy="38" r="3" fill="url(#nlg)" opacity="0.9"/>
    <circle cx="33" cy="38" r="3" fill="url(#nlg)" opacity="0.9"/>
    <circle cx="24" cy="24" r="6.5" fill="#1e1b4b"/>
    <circle cx="24" cy="24" r="4.5" fill="url(#nlg)"/>
  </svg>
)

const ICON_MAP = { Home, LayoutDashboard, Users, Settings, Wrench, Zap, Star, Layers, ShieldCheck, DollarSign }

function NavIcon({ name, className }) {
  const Icon = ICON_MAP[name]
  return Icon ? <Icon className={className} /> : null
}

export default function Navbar({ onToggleSidebar, sidebarOpen }) {
  const { user, logout } = useAuth()
  const location         = useLocation()
  const navigate         = useNavigate()
  const [dropOpen, setDropOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate(ROUTES.LOGIN)
  }

  const currentPage = NAV_ITEMS.find(i => i.path === location.pathname)?.label || 'Inicio'

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center border-b border-white/60 bg-white/75 backdrop-blur-md px-4 gap-4 shadow-sm">

      {/* Toggle sidebar (móvil) */}
      <button
        onClick={onToggleSidebar}
        aria-label="Toggle menú"
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 transition-colors lg:hidden"
      >
        {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Logo */}
      <Link to={ROUTES.HOME} className="flex items-center gap-2 font-display font-bold text-primary-700 text-lg">
        <AILogoIcon />
        <span className="hidden sm:block">{APP_NAME}</span>
      </Link>

      {/* Breadcrumb */}
      <span className="hidden md:block text-sm text-slate-400 font-medium ml-2">
        / {currentPage}
      </span>

      <div className="flex-1" />

      {/* Notificaciones */}
      <button
        aria-label="Notificaciones"
        className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 transition-colors"
      >
        <Bell className="h-5 w-5" />
        <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500" />
      </button>

      {/* User dropdown */}
      <div className="relative">
        <button
          onClick={() => setDropOpen(o => !o)}
          aria-expanded={dropOpen}
          aria-haspopup="true"
          className="flex items-center gap-2 rounded-xl px-3 py-1.5 hover:bg-slate-100 transition-colors"
        >
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-700 flex items-center justify-center text-white text-sm font-bold">
            {user?.name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-sm font-semibold text-slate-800 leading-none">
              {user?.name || user?.username || 'Usuario'}
            </p>
            <p className="text-xs text-slate-400 leading-none mt-0.5">{user?.email || ''}</p>
          </div>
          <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${dropOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Dropdown */}
        {dropOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setDropOpen(false)} />
            <div className="absolute right-0 top-full mt-2 z-50 w-52 glass-card py-1 animate-slide-up">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="text-sm font-semibold text-slate-800 truncate">
                  {user?.name || 'Usuario'}
                </p>
                <p className="text-xs text-slate-400 truncate">{user?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600
                           hover:bg-red-50 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Cerrar sesión
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  )
}
