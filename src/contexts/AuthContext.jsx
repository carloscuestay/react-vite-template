// ============================================================
//  AUTH CONTEXT – Estado global de autenticación
// ============================================================
import { createContext, useContext, useEffect, useReducer, useCallback } from 'react'
import {
  loginWithCredentials,
  logout as logoutService,
  getProfile,
  isAuthenticated,
} from '@/services/auth.service'

// ── Estado inicial ─────────────────────────────────────────────
const initialState = {
  user:        null,
  isAuth:      false,
  isLoading:   true,
  error:       null,
}

// ── Reducer ────────────────────────────────────────────────────
function authReducer(state, action) {
  switch (action.type) {
    case 'AUTH_INIT':
      return { ...state, isLoading: true, error: null }
    case 'AUTH_SUCCESS':
      return { ...state, user: action.payload, isAuth: true, isLoading: false, error: null }
    case 'AUTH_FAILURE':
      return { ...state, user: null, isAuth: false, isLoading: false, error: action.payload }
    case 'AUTH_LOGOUT':
      return { ...initialState, isLoading: false }
    case 'CLEAR_ERROR':
      return { ...state, error: null }
    default:
      return state
  }
}

// ── Context ────────────────────────────────────────────────────
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Verificar sesión al arrancar
  useEffect(() => {
  const init = async () => {
    if (!isAuthenticated()) {
      dispatch({ type: 'AUTH_FAILURE', payload: null })
      return
    }
    try {
      // ── MODO DEMO ──────────────────────────────────────────
      const mockUser = localStorage.getItem('mock_user')
      if (mockUser) {
        dispatch({ type: 'AUTH_SUCCESS', payload: JSON.parse(mockUser) })
        return
      }
      // ── CON BACKEND REAL ───────────────────────────────────
      const user = await getProfile()
      dispatch({ type: 'AUTH_SUCCESS', payload: user })
    } catch {
      dispatch({ type: 'AUTH_FAILURE', payload: null })
    }
  }
  init()
}, [])

  const login = useCallback(async (email, password) => {
    dispatch({ type: 'AUTH_INIT' })
    try {
      await loginWithCredentials(email, password)
      const user = await getProfile()
      dispatch({ type: 'AUTH_SUCCESS', payload: user })
      return { success: true }
    } catch (err) {
      const msg = err.response?.data?.detail || 'Credenciales inválidas'
      dispatch({ type: 'AUTH_FAILURE', payload: msg })
      return { success: false, error: msg }
    }
  }, [])

  const logout = useCallback(async () => {
    await logoutService()
    dispatch({ type: 'AUTH_LOGOUT' })
  }, [])

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' })
  }, [])

  const value = { ...state, login, logout, clearError }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
