// ============================================================
//  HOME – Página principal con las 8 funcionalidades
// ============================================================
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { ROUTES } from '@/utils/constants'
import {
  Settings, Users, Wrench, LayoutDashboard,
  LogOut, Zap, Star, Layers,
  ArrowRight
} from 'lucide-react'

const FEATURES = [
  {
    key:         'configuracion',
    label:       'Configuración',
    description: 'Ajusta parámetros globales del sistema, temas y preferencias de usuario.',
    icon:        Settings,
    path:        ROUTES.CONFIGURACION,
    color:       'from-blue-400 to-blue-600',
    bg:          'bg-blue-50',
    text:        'text-blue-700',
    badge:       'Sistema',
  },
  {
    key:         'administracion',
    label:       'Administración',
    description: 'Gestiona usuarios, roles y permisos de la plataforma.',
    icon:        Users,
    path:        ROUTES.ADMINISTRACION,
    color:       'from-violet-400 to-violet-600',
    bg:          'bg-violet-50',
    text:        'text-violet-700',
    badge:       'Usuarios',
  },
  {
    key:         'herramientas',
    label:       'Herramientas',
    description: 'Utilidades, diagnósticos y herramientas de soporte técnico.',
    icon:        Wrench,
    path:        ROUTES.HERRAMIENTAS,
    color:       'from-amber-400 to-orange-500',
    bg:          'bg-amber-50',
    text:        'text-amber-700',
    badge:       'Dev',
  },
  {
    key:         'dashboard',
    label:       'Dashboard',
    description: 'Visualiza métricas, KPIs y el estado general de la plataforma.',
    icon:        LayoutDashboard,
    path:        ROUTES.DASHBOARD,
    color:       'from-emerald-400 to-teal-600',
    bg:          'bg-emerald-50',
    text:        'text-emerald-700',
    badge:       'Analytics',
  },
  {
    key:         'salida',
    label:       'Salida',
    description: 'Cierra sesión de forma segura y regresa a la pantalla de inicio.',
    icon:        LogOut,
    path:        null,
    color:       'from-rose-400 to-red-600',
    bg:          'bg-rose-50',
    text:        'text-rose-700',
    badge:       'Seguridad',
    isLogout:    true,
  },
  {
    key:         'funcion1',
    label:       'Función 1',
    description: 'Módulo personalizable #1. Integra tu lógica de negocio aquí.',
    icon:        Zap,
    path:        ROUTES.FUNCION1,
    color:       'from-sky-400 to-cyan-600',
    bg:          'bg-sky-50',
    text:        'text-sky-700',
    badge:       'Custom',
  },
  {
    key:         'funcion2',
    label:       'Función 2',
    description: 'Módulo personalizable #2. Conecta con tu backend fácilmente.',
    icon:        Star,
    path:        ROUTES.FUNCION2,
    color:       'from-pink-400 to-fuchsia-600',
    bg:          'bg-pink-50',
    text:        'text-pink-700',
    badge:       'Custom',
  },
  {
    key:         'funcion3',
    label:       'Función 3',
    description: 'Módulo personalizable #3. Extiende la plataforma sin límites.',
    icon:        Layers,
    path:        ROUTES.FUNCION3,
    color:       'from-indigo-400 to-purple-600',
    bg:          'bg-indigo-50',
    text:        'text-indigo-700',
    badge:       'Custom',
  },
]

function FeatureCard({ feature, onLogout }) {
  const navigate = useNavigate()
  const Icon     = feature.icon

  const handleClick = () => {
    if (feature.isLogout) { onLogout(); return }
    navigate(feature.path)
  }

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={e => e.key === 'Enter' && handleClick()}
      aria-label={`Ir a ${feature.label}`}
      className="feature-card cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 rounded-2xl"
    >
      {/* Icono */}
      <div className={`rounded-xl bg-gradient-to-br ${feature.color} p-3 shadow-md group-hover:shadow-lg transition-shadow`}>
        <Icon className="h-7 w-7 text-white" aria-hidden="true" />
      </div>

      {/* Contenido */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-semibold text-slate-800 text-base">{feature.label}</h3>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${feature.bg} ${feature.text}`}>
            {feature.badge}
          </span>
        </div>
        <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
      </div>

      {/* Arrow */}
      <ArrowRight className="h-5 w-5 text-slate-300 group-hover:text-primary-500 group-hover:translate-x-1 transition-all shrink-0" />
    </article>
  )
}

export default function Home() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate(ROUTES.LOGIN)
  }

  const name = user?.name || user?.username || 'Usuario'
  const hour = new Date().getHours()
  const greeting = hour < 12 ? '☀️ Buenos días' : hour < 19 ? '🌤️ Buenas tardes' : '🌙 Buenas noches'

  return (
    <div className="min-h-full p-6 md:p-8 max-w-7xl mx-auto">

      {/* Header */}
      <header className="mb-10 animate-fade-in">
        <p className="text-sm font-medium text-primary-500 mb-1">{greeting}</p>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
          Hola, <span className="text-gradient">{name}</span> 👋
        </h1>
        <p className="mt-2 text-slate-500">¿Qué deseas hacer hoy?</p>
      </header>

      {/* Stats rápidas */}
      <section aria-label="Estadísticas rápidas" className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Módulos',    value: '8',    icon: '📦' },
          { label: 'Backend',   value: '3+',   icon: '🔌' },
          { label: 'Despliegue',value: '4',    icon: '☁️' },
          { label: 'CI/CD',     value: '2',    icon: '🚀' },
        ].map(stat => (
          <div key={stat.label} className="glass-card p-4 flex items-center gap-3">
            <span className="text-2xl">{stat.icon}</span>
            <div>
              <p className="text-xl font-bold text-slate-800">{stat.value}</p>
              <p className="text-xs text-slate-500">{stat.label}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Feature grid */}
      <section aria-label="Funcionalidades">
        <h2 className="text-lg font-semibold text-slate-700 mb-4">Funcionalidades</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {FEATURES.map((f, i) => (
            <div
              key={f.key}
              className="animate-slide-up"
              style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'both' }}
            >
              <FeatureCard feature={f} onLogout={handleLogout} />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
