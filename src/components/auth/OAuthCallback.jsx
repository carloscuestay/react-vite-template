// ============================================================
//  OAUTH CALLBACK – Manejo del retorno del proveedor OAuth
// ============================================================
import { useEffect, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { exchangeCodeForTokens } from '@/services/auth.service'
import { useAuth } from '@/contexts/AuthContext'
import { ROUTES } from '@/utils/constants'

export default function OAuthCallback() {
  const [searchParams] = useSearchParams()
  const navigate       = useNavigate()
  const { login }      = useAuth()
  const processed      = useRef(false)

  useEffect(() => {
  if (processed.current) return
  processed.current = true

  const code  = searchParams.get('code')
  const state = searchParams.get('state')
  const error = searchParams.get('error')

  if (error) {
    navigate(ROUTES.LOGIN + '?error=' + encodeURIComponent(error))
    return
  }

  if (!code || !state) {
    navigate(ROUTES.LOGIN)
    return
  }

  // ── MODO DEMO (sin backend) ──────────────────────────────
  // Elimina este bloque cuando conectes un backend real
  const mockUser = { name: 'Usuario Demo', email: 'demo@gmail.com' }
  localStorage.setItem('access_token',  'demo-token-mock')
  localStorage.setItem('refresh_token', 'demo-refresh-mock')
  localStorage.setItem('mock_user',     JSON.stringify(mockUser))
  navigate(ROUTES.HOME, { replace: true })
  // ── CON BACKEND REAL usa esto en su lugar: ───────────────
  // exchangeCodeForTokens(code, state)
  //   .then(() => navigate(ROUTES.HOME, { replace: true }))
  //   .catch(() => navigate(ROUTES.LOGIN + '?error=oauth_failed'))

}, [searchParams, navigate])

  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4 bg-mesh">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" />
      <p className="text-sm font-medium text-slate-600">Verificando identidad…</p>
    </div>
  )
}
