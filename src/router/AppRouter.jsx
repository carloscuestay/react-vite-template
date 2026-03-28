// ============================================================
//  APP ROUTER – Rutas de la aplicación
// ============================================================
import { Routes, Route, Navigate } from 'react-router-dom'
import { ROUTES } from '@/utils/constants'
import ProtectedRoute from './ProtectedRoute'
import Layout         from '@/components/layout/Layout'
import Login          from '@/components/auth/Login'
import OAuthCallback  from '@/components/auth/OAuthCallback'
import Home           from '@/components/pages/Home'
import Configuracion  from '@/components/pages/Configuracion'
import Administracion from '@/components/pages/Administracion'
import Herramientas   from '@/components/pages/Herramientas'
import Dashboard      from '@/components/pages/Dashboard'
import Funcion1       from '@/components/pages/Funcion1'
import Funcion2       from '@/components/pages/Funcion2'
import Funcion3       from '@/components/pages/Funcion3'
import Permisos       from '@/components/pages/Permisos'
import Moneda         from '@/components/pages/Moneda'

export default function AppRouter() {
  return (
    <Routes>
      {/* ── Públicas ──────────────────────────────────── */}
      <Route path={ROUTES.LOGIN}         element={<Login />} />
      <Route path={ROUTES.AUTH_CALLBACK} element={<OAuthCallback />} />

      {/* ── Protegidas ────────────────────────────────── */}
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index                          element={<Home />} />
        <Route path={ROUTES.CONFIGURACION}    element={<Configuracion />} />
        <Route path={ROUTES.ADMINISTRACION}   element={<Administracion />} />
        <Route path={ROUTES.HERRAMIENTAS}     element={<Herramientas />} />
        <Route path={ROUTES.DASHBOARD}        element={<Dashboard />} />
        <Route path={ROUTES.FUNCION1}         element={<Funcion1 />} />
        <Route path={ROUTES.FUNCION2}         element={<Funcion2 />} />
        <Route path={ROUTES.FUNCION3}         element={<Funcion3 />} />
        <Route path={ROUTES.PERMISOS}         element={<Permisos />} />
        <Route path={ROUTES.MONEDA}           element={<Moneda />} />
      </Route>

      {/* ── Fallback ──────────────────────────────────── */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}