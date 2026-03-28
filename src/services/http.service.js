// ============================================================
//  HTTP SERVICE – Configuración centralizada de Axios
//  Compatible con: Django · Laravel · .NET
// ============================================================
import axios from 'axios'
import { API_BASE_URL, TOKEN_KEY, REFRESH_KEY, ROUTES } from '@/utils/constants'

const http = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30_000,
  headers: {
    'Content-Type': 'application/json',
    'Accept':       'application/json',
  },
})

// ── Request Interceptor ────────────────────────────────────────
http.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // =========================================================
    // INTEGRATION POINT: Headers adicionales por backend
    // =========================================================
    // DJANGO – CSRF token (si usas sessions)
    //   const csrfToken = getCookie('csrftoken')
    //   if (csrfToken) config.headers['X-CSRFToken'] = csrfToken
    //
    // LARAVEL – Sanctum CSRF
    //   config.headers['X-XSRF-TOKEN'] = getCookie('XSRF-TOKEN')
    //
    // .NET – Anti-forgery (si aplica)
    //   config.headers['RequestVerificationToken'] = getAntiForgeryToken()
    // =========================================================

    return config
  },
  (error) => Promise.reject(error)
)

// ── Response Interceptor ──────────────────────────────────────
http.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    // Auto-refresh del token si expira (401)
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const refreshToken = localStorage.getItem(REFRESH_KEY)
        if (!refreshToken) throw new Error('No refresh token')

        // =====================================================
        // INTEGRATION POINT: Endpoint de refresh por backend
        // =====================================================
        // DJANGO (Simple JWT):
        //   const { data } = await axios.post(`${API_BASE_URL}/auth/token/refresh/`, { refresh: refreshToken })
        //
        // LARAVEL (Passport / Sanctum):
        //   const { data } = await axios.post(`${API_BASE_URL}/auth/refresh`, { refresh_token: refreshToken })
        //
        // .NET (JWT):
        //   const { data } = await axios.post(`${API_BASE_URL}/auth/refresh`, { refreshToken })
        // =====================================================
        const { data } = await axios.post(`${API_BASE_URL}/auth/token/refresh/`, {
          refresh: refreshToken,
        })

        localStorage.setItem(TOKEN_KEY, data.access)
        originalRequest.headers.Authorization = `Bearer ${data.access}`
        return http(originalRequest)
      } catch {
        // Refresh falló → limpiar sesión y redirigir al login
        localStorage.removeItem(TOKEN_KEY)
        localStorage.removeItem(REFRESH_KEY)
        window.location.href = ROUTES.LOGIN
      }
    }

    return Promise.reject(error)
  }
)

export default http
