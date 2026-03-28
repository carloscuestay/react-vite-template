// ============================================================
//  AUTH SERVICE – OAuth 2.0 + JWT
//  Compatible con: Django · Laravel · .NET
// ============================================================
import http from './http.service'
import { OAUTH_PROVIDERS, TOKEN_KEY, REFRESH_KEY } from '@/utils/constants'

// ─── OAuth 2.0: Iniciar flujo de autorización ─────────────────
export const initiateOAuth = (provider = 'GOOGLE') => {
  const cfg = OAUTH_PROVIDERS[provider]
  if (!cfg) throw new Error(`Provider desconocido: ${provider}`)

  const state = crypto.randomUUID()
  sessionStorage.setItem('oauth_state', state)
  sessionStorage.setItem('oauth_provider', provider)

  const params = new URLSearchParams({
    client_id:     cfg.clientId,
    redirect_uri:  cfg.redirectUri,
    response_type: cfg.responseType,
    scope:         cfg.scope,
    state,
    ...(provider === 'GOOGLE' ? { access_type: 'offline', prompt: 'consent' } : {}),
  })

  window.location.href = `${cfg.authorizationUrl}?${params.toString()}`
}

// ─── OAuth 2.0: Intercambiar código por tokens ────────────────
export const exchangeCodeForTokens = async (code, state) => {
  const savedState    = sessionStorage.getItem('oauth_state')
  const savedProvider = sessionStorage.getItem('oauth_provider')

  if (state !== savedState) throw new Error('State CSRF mismatch')

  // =========================================================
  // INTEGRATION POINT: Envío del código al backend
  // =========================================================
  // El backend intercambia el código con el proveedor OAuth
  // y devuelve access/refresh tokens propios de la app.
  //
  // DJANGO (allauth / dj-rest-auth):
  //   POST /api/auth/social/google/
  //   Body: { code, redirect_uri }
  //
  // LARAVEL (Socialite):
  //   POST /api/auth/social/callback
  //   Body: { provider, code, redirect_uri }
  //
  // .NET (IdentityServer / MSAL):
  //   POST /api/auth/external/callback
  //   Body: { provider, code, redirectUri }
  // =========================================================
  const { data } = await http.post('/auth/social/callback', {
    provider:    savedProvider,
    code,
    redirectUri: OAUTH_PROVIDERS[savedProvider]?.redirectUri,
  })

  localStorage.setItem(TOKEN_KEY,   data.access)
  localStorage.setItem(REFRESH_KEY, data.refresh)
  sessionStorage.removeItem('oauth_state')
  sessionStorage.removeItem('oauth_provider')

  return data
}

// ─── Login con credenciales (email/password) ──────────────────
export const loginWithCredentials = async (email, password) => {
  // =========================================================
  // INTEGRATION POINT: Login clásico por backend
  // =========================================================
  // DJANGO (Simple JWT):
  //   POST /api/auth/token/     Body: { username, password }
  //
  // LARAVEL (Sanctum / Passport):
  //   POST /api/auth/login      Body: { email, password }
  //
  // .NET (Identity):
  //   POST /api/auth/login      Body: { email, password }
  // =========================================================
  const { data } = await http.post('/auth/token/', { username: email, password })
  localStorage.setItem(TOKEN_KEY,   data.access)
  localStorage.setItem(REFRESH_KEY, data.refresh)
  return data
}

// ─── Logout ────────────────────────────────────────────────────
export const logout = async () => {
  try {
    const refresh = localStorage.getItem(REFRESH_KEY)
    // =========================================================
    // INTEGRATION POINT: Revocar refresh token en backend
    // =========================================================
    // DJANGO: POST /api/auth/token/blacklist/   Body: { refresh }
    // LARAVEL: POST /api/auth/logout
    // .NET:    POST /api/auth/revoke
    // =========================================================
    await http.post('/auth/token/blacklist/', { refresh })
  } catch {
    // Si falla, igual limpiamos local
  } finally {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(REFRESH_KEY)
  }
}

// ─── Obtener perfil del usuario autenticado ──────────────────
export const getProfile = async () => {
  // =========================================================
  // INTEGRATION POINT: Endpoint de perfil
  // =========================================================
  // DJANGO: GET /api/auth/user/
  // LARAVEL: GET /api/user
  // .NET:    GET /api/auth/profile
  // =========================================================
  const { data } = await http.get('/auth/user/')
  return data
}

// ─── Verificar si hay sesión activa ──────────────────────────
export const isAuthenticated = () => {
  return Boolean(localStorage.getItem(TOKEN_KEY))
}
