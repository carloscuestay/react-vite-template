// ============================================================
//  CONSTANTS – react-vite-template
// ============================================================

export const APP_NAME = import.meta.env.VITE_APP_NAME || 'React Vite Template'
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

// ── Auth ──────────────────────────────────────────────────────
export const TOKEN_KEY   = import.meta.env.VITE_AUTH_TOKEN_KEY   || 'access_token'
export const REFRESH_KEY = import.meta.env.VITE_AUTH_REFRESH_KEY || 'refresh_token'

// ── Routes ────────────────────────────────────────────────────
export const ROUTES = {
  LOGIN:          '/login',
  AUTH_CALLBACK:  '/auth/callback',
  HOME:           '/',
  CONFIGURACION:  '/configuracion',
  ADMINISTRACION: '/administracion',
  HERRAMIENTAS:   '/herramientas',
  DASHBOARD:      '/dashboard',
  FUNCION1:       '/funcion-1',
  FUNCION2:       '/funcion-2',
  FUNCION3:       '/funcion-3',
  PERMISOS:       '/permisos',
  MONEDA:         '/moneda'
}

// ── OAuth providers ───────────────────────────────────────────
export const OAUTH_PROVIDERS = {
  GOOGLE: {
    name:          'Google',
    clientId:      import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_ID,
    redirectUri:   import.meta.env.VITE_OAUTH_GOOGLE_REDIRECT_URI,
    authorizationUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
    scope:         'openid email profile',
    responseType:  'code',
  },
  GITHUB: {
    name:          'GitHub',
    clientId:      import.meta.env.VITE_OAUTH_GITHUB_CLIENT_ID,
    redirectUri:   import.meta.env.VITE_OAUTH_GITHUB_REDIRECT_URI,
    authorizationUrl: 'https://github.com/login/oauth/authorize',
    scope:         'read:user user:email',
    responseType:  'code',
  },
  MICROSOFT: {
    name:          'Microsoft',
    clientId:      import.meta.env.VITE_OAUTH_MICROSOFT_CLIENT_ID,
    tenantId:      import.meta.env.VITE_OAUTH_MICROSOFT_TENANT_ID,
    redirectUri:   import.meta.env.VITE_OAUTH_MICROSOFT_REDIRECT_URI,
    authorizationUrl: `https://login.microsoftonline.com/${import.meta.env.VITE_OAUTH_MICROSOFT_TENANT_ID}/oauth2/v2.0/authorize`,
    scope:         'openid email profile',
    responseType:  'code',
  },
}

// ── Navigation menu ───────────────────────────────────────────
export const NAV_ITEMS = [
  { key: 'home',          label: 'Inicio',         icon: 'Home',          path: ROUTES.HOME },
  { key: 'dashboard',     label: 'Dashboard',      icon: 'LayoutDashboard', path: ROUTES.DASHBOARD },
  { key: 'administracion',label: 'Administración', icon: 'Users',         path: ROUTES.ADMINISTRACION },
  { key: 'configuracion', label: 'Configuración',  icon: 'Settings',      path: ROUTES.CONFIGURACION },
  { key: 'herramientas',  label: 'Herramientas',   icon: 'Wrench',        path: ROUTES.HERRAMIENTAS },
  { key: 'funcion1',      label: 'Función 1',      icon: 'Zap',           path: ROUTES.FUNCION1 },
  { key: 'funcion2',      label: 'Función 2',      icon: 'Star',          path: ROUTES.FUNCION2 },
  { key: 'funcion3',      label: 'Función 3',      icon: 'Layers',        path: ROUTES.FUNCION3 },
  { key: 'permisos', label: 'Permisos',  icon: 'ShieldCheck', path: ROUTES.PERMISOS },
  { key: 'moneda',   label: 'Moneda',    icon: 'DollarSign',  path: ROUTES.MONEDA   }
]
