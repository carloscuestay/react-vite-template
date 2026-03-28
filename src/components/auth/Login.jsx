// ============================================================
//  LOGIN – Autenticación con credenciales + OAuth 2.0
// ============================================================
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { initiateOAuth } from '@/services/auth.service'
import { APP_NAME, ROUTES } from '@/utils/constants'

// ── AI Brand Logo ─────────────────────────────────────────────
const AIBrainLogo = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="lg1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#a78bfa"/>
        <stop offset="100%" stopColor="#6366f1"/>
      </linearGradient>
      <linearGradient id="lg2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#c4b5fd"/>
        <stop offset="100%" stopColor="#818cf8"/>
      </linearGradient>
      <filter id="gf">
        <feGaussianBlur stdDeviation="1.2" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <rect width="48" height="48" rx="12" fill="#0f0c29"/>
    <rect width="48" height="48" rx="12" fill="url(#lg1)" opacity="0.18"/>
    <g stroke="#818cf8" strokeWidth="1.1" opacity="0.5" filter="url(#gf)">
      <line x1="12" y1="13" x2="24" y2="9"/>
      <line x1="24" y1="9"  x2="36" y2="13"/>
      <line x1="12" y1="13" x2="24" y2="24"/>
      <line x1="24" y1="9"  x2="24" y2="24"/>
      <line x1="36" y1="13" x2="24" y2="24"/>
      <line x1="9"  y1="26" x2="24" y2="24"/>
      <line x1="39" y1="26" x2="24" y2="24"/>
      <line x1="24" y1="24" x2="15" y2="38"/>
      <line x1="24" y1="24" x2="33" y2="38"/>
      <line x1="9"  y1="26" x2="15" y2="38"/>
      <line x1="39" y1="26" x2="33" y2="38"/>
    </g>
    <circle cx="12" cy="13" r="3"   fill="url(#lg2)" opacity="0.9"/>
    <circle cx="24" cy="9"  r="3"   fill="url(#lg2)" opacity="0.9"/>
    <circle cx="36" cy="13" r="3"   fill="url(#lg2)" opacity="0.9"/>
    <circle cx="9"  cy="26" r="2.8" fill="url(#lg2)" opacity="0.85"/>
    <circle cx="39" cy="26" r="2.8" fill="url(#lg2)" opacity="0.85"/>
    <circle cx="15" cy="38" r="3"   fill="url(#lg2)" opacity="0.9"/>
    <circle cx="33" cy="38" r="3"   fill="url(#lg2)" opacity="0.9"/>
    <circle cx="24" cy="24" r="6.5" fill="#1e1b4b"/>
    <circle cx="24" cy="24" r="4.5" fill="url(#lg1)"/>
    <circle cx="24" cy="24" r="8"   fill="none" stroke="#a78bfa" strokeWidth="0.9" opacity="0.5"/>
    <circle cx="24" cy="24" r="11"  fill="none" stroke="#6366f1" strokeWidth="0.6" opacity="0.3"/>
  </svg>
)

// ── AI Neural Hero Illustration ────────────────────────────────
const AIHeroIllustration = () => (
  <svg viewBox="0 0 420 320" className="w-full max-w-lg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="hg1" cx="50%" cy="50%" r="50%">
        <stop offset="0%"   stopColor="#7c3aed" stopOpacity="0.25"/>
        <stop offset="100%" stopColor="#6366f1" stopOpacity="0"/>
      </radialGradient>
      <linearGradient id="hg2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%"   stopColor="#a78bfa"/>
        <stop offset="100%" stopColor="#6366f1"/>
      </linearGradient>
      <linearGradient id="hg3" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%"   stopColor="#c4b5fd"/>
        <stop offset="100%" stopColor="#818cf8"/>
      </linearGradient>
      <filter id="hblur">
        <feGaussianBlur stdDeviation="4"/>
      </filter>
      <filter id="hglow">
        <feGaussianBlur stdDeviation="2" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>

    {/* Ambient glow */}
    <ellipse cx="210" cy="160" rx="190" ry="140" fill="url(#hg1)" filter="url(#hblur)"/>

    {/* Outer orbit ring */}
    <ellipse cx="210" cy="160" rx="155" ry="115" fill="none" stroke="#a78bfa" strokeWidth="0.6" strokeDasharray="4 8" opacity="0.3"/>

    {/* Neural connections layer 1 */}
    <g stroke="#818cf8" strokeWidth="1" opacity="0.35" filter="url(#hglow)">
      <line x1="75"  y1="65"  x2="155" y2="110"/>
      <line x1="155" y1="110" x2="210" y2="80"/>
      <line x1="210" y1="80"  x2="275" y2="115"/>
      <line x1="275" y1="115" x2="345" y2="75"/>
      <line x1="75"  y1="65"  x2="115" y2="165"/>
      <line x1="115" y1="165" x2="210" y2="160"/>
      <line x1="155" y1="110" x2="210" y2="160"/>
      <line x1="210" y1="80"  x2="210" y2="160"/>
      <line x1="275" y1="115" x2="210" y2="160"/>
      <line x1="345" y1="75"  x2="310" y2="170"/>
      <line x1="310" y1="170" x2="210" y2="160"/>
      <line x1="210" y1="160" x2="130" y2="235"/>
      <line x1="210" y1="160" x2="270" y2="240"/>
      <line x1="115" y1="165" x2="130" y2="235"/>
      <line x1="310" y1="170" x2="270" y2="240"/>
      <line x1="50"  y1="175" x2="115" y2="165"/>
      <line x1="50"  y1="175" x2="130" y2="235"/>
      <line x1="370" y1="185" x2="310" y2="170"/>
      <line x1="370" y1="185" x2="270" y2="240"/>
      <line x1="210" y1="160" x2="200" y2="270"/>
    </g>

    {/* Secondary connections */}
    <g stroke="#c4b5fd" strokeWidth="0.7" opacity="0.2">
      <line x1="75" y1="65" x2="210" y2="160"/>
      <line x1="345" y1="75" x2="210" y2="160"/>
      <line x1="50"  y1="175" x2="200" y2="270"/>
      <line x1="370" y1="185" x2="200" y2="270"/>
    </g>

    {/* Outer nodes */}
    <circle cx="75"  cy="65"  r="7"   fill="url(#hg2)" opacity="0.85"/>
    <circle cx="210" cy="80"  r="8"   fill="url(#hg2)" opacity="0.9"/>
    <circle cx="345" cy="75"  r="7"   fill="url(#hg2)" opacity="0.85"/>
    <circle cx="50"  cy="175" r="7"   fill="url(#hg3)" opacity="0.8"/>
    <circle cx="155" cy="110" r="8"   fill="url(#hg2)" opacity="0.88"/>
    <circle cx="275" cy="115" r="8"   fill="url(#hg2)" opacity="0.88"/>
    <circle cx="115" cy="165" r="8.5" fill="url(#hg3)" opacity="0.85"/>
    <circle cx="310" cy="170" r="8.5" fill="url(#hg3)" opacity="0.85"/>
    <circle cx="370" cy="185" r="7"   fill="url(#hg3)" opacity="0.8"/>
    <circle cx="130" cy="235" r="7"   fill="url(#hg2)" opacity="0.85"/>
    <circle cx="270" cy="240" r="7"   fill="url(#hg2)" opacity="0.85"/>
    <circle cx="200" cy="270" r="7"   fill="url(#hg3)" opacity="0.8"/>

    {/* Central node — pulsing rings */}
    <circle cx="210" cy="160" r="42" fill="#4c1d95" opacity="0.12"/>
    <circle cx="210" cy="160" r="34" fill="#4c1d95" opacity="0.18"/>
    <circle cx="210" cy="160" r="22" fill="#1e1b4b" opacity="0.9"/>
    <circle cx="210" cy="160" r="16" fill="url(#hg2)"/>
    <circle cx="210" cy="160" r="26" fill="none" stroke="#a78bfa" strokeWidth="1.2" opacity="0.55"/>
    <circle cx="210" cy="160" r="34" fill="none" stroke="#818cf8" strokeWidth="0.8" opacity="0.35"/>
    <circle cx="210" cy="160" r="42" fill="none" stroke="#6366f1" strokeWidth="0.5" opacity="0.2"/>

    {/* Central "AI" text */}
    <text x="210" y="165" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="11" fill="white" opacity="0.95">AI</text>

    {/* Floating mini nodes around center */}
    <circle cx="210" cy="126" r="3.5" fill="#c4b5fd" opacity="0.7"/>
    <circle cx="244" cy="160" r="3.5" fill="#c4b5fd" opacity="0.7"/>
    <circle cx="210" cy="194" r="3.5" fill="#c4b5fd" opacity="0.7"/>
    <circle cx="176" cy="160" r="3.5" fill="#c4b5fd" opacity="0.7"/>
  </svg>
)

// SVG inline de logos OAuth
const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
)

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
)

const MicrosoftIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
    <rect x="1" y="1" width="10" height="10" fill="#F25022"/>
    <rect x="13" y="1" width="10" height="10" fill="#7FBA00"/>
    <rect x="1" y="13" width="10" height="10" fill="#00A4EF"/>
    <rect x="13" y="13" width="10" height="10" fill="#FFB900"/>
  </svg>
)

export default function Login() {
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [showPwd,  setShowPwd]  = useState(false)
  const [loading,  setLoading]  = useState(false)

  const { login, error, clearError } = useAuth()
  const navigate  = useNavigate()
  const location  = useLocation()
  const from      = location.state?.from?.pathname || ROUTES.HOME

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    clearError()
    const result = await login(email, password)
    if (result.success) navigate(from, { replace: true })
    setLoading(false)
  }

  const handleOAuth = (provider) => {
    clearError()
    initiateOAuth(provider)
  }

  return (
    <div className="relative flex min-h-screen bg-mesh overflow-hidden">

      {/* ── Watermarks IA ────────────────────────────────────── */}
      <div className="watermark absolute -top-10 -left-10 text-[18rem] leading-none select-none font-bold">∇</div>
      <div className="watermark absolute -bottom-16 -right-16 text-[16rem] leading-none select-none font-bold">∑</div>
      <div className="watermark absolute top-1/2 left-1/3 text-[12rem] leading-none select-none font-bold">AI</div>

      {/* ── Panel izquierdo decorativo ───────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 flex-col items-center justify-center p-16 relative">
        <div className="max-w-md text-center animate-fade-in">

          {/* AI Hero Illustration */}
          <div className="mb-6 animate-float">
            <AIHeroIllustration />
          </div>

          <h1 className="text-5xl font-bold text-gradient mb-4 font-display">
            {APP_NAME}
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            Plataforma de inteligencia artificial con React + Vite.<br/>
            Seguridad OAuth 2.0, diseño responsivo y lista para escalar.
          </p>

          {/* Badges */}
          <div className="mt-10 flex flex-wrap gap-2 justify-center">
            {['React 18', 'Vite 5', 'AI Ready', 'OAuth 2.0', 'JWT'].map(b => (
              <span key={b} className="glass-card px-3 py-1 text-xs font-semibold text-primary-700 rounded-full">
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Panel derecho – formulario ───────────────────────── */}
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="glass-card w-full max-w-md p-8 animate-slide-up">

          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mb-3 inline-flex justify-center">
              <AIBrainLogo size={56} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Iniciar sesión</h2>
            <p className="mt-1 text-sm text-slate-500">Accede a tu cuenta</p>
          </div>

          {/* Error banner */}
          {error && (
            <div role="alert" className="mb-4 flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Formulario */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                className="input-field"
                placeholder="usuario@ejemplo.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
                Contraseña
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPwd ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  className="input-field pr-10"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  aria-label={showPwd ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  onClick={() => setShowPwd(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPwd ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center py-3 text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Ingresando…
                </span>
              ) : 'Ingresar'}
            </button>
          </form>

          {/* Separador */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs text-slate-400 font-medium">O continúa con</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {/* OAuth Buttons */}
          <div className="space-y-3">
            {[
              { provider: 'GOOGLE',    icon: <GoogleIcon />,    label: 'Continuar con Google' },
              { provider: 'GITHUB',    icon: <GitHubIcon />,    label: 'Continuar con GitHub' },
              { provider: 'MICROSOFT', icon: <MicrosoftIcon />, label: 'Continuar con Microsoft' },
            ].map(({ provider, icon, label }) => (
              <button
                key={provider}
                type="button"
                onClick={() => handleOAuth(provider)}
                className="w-full flex items-center justify-center gap-3 rounded-xl border border-slate-200
                           bg-white/70 px-4 py-2.5 text-sm font-medium text-slate-700
                           hover:bg-white hover:border-slate-300 active:scale-[0.98]
                           transition-all duration-200 backdrop-blur-sm"
              >
                {icon}
                {label}
              </button>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}
