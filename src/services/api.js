// ============================================================
//  API SERVICE – CRUD genérico reutilizable
//  Compatible con: Django · Laravel · .NET
// ============================================================
import http from './http.service'

// ─── Factory para crear servicios por recurso ─────────────────
export const createApiService = (resource) => ({
  /** GET /api/{resource}/  */
  list: (params = {}) => http.get(`/${resource}/`, { params }).then(r => r.data),

  /** GET /api/{resource}/{id}/  */
  get: (id) => http.get(`/${resource}/${id}/`).then(r => r.data),

  /** POST /api/{resource}/  */
  create: (payload) => http.post(`/${resource}/`, payload).then(r => r.data),

  /** PUT /api/{resource}/{id}/  */
  update: (id, payload) => http.put(`/${resource}/${id}/`, payload).then(r => r.data),

  /** PATCH /api/{resource}/{id}/  */
  patch: (id, payload) => http.patch(`/${resource}/${id}/`, payload).then(r => r.data),

  /** DELETE /api/{resource}/{id}/  */
  remove: (id) => http.delete(`/${resource}/${id}/`).then(r => r.data),
})

// ─── Servicios concretos ───────────────────────────────────────
// =========================================================
// INTEGRATION POINT: Agrega aquí tus recursos de negocio
// =========================================================
// Ejemplo:
//   export const userService    = createApiService('users')
//   export const productService = createApiService('products')
//   export const orderService   = createApiService('orders')
// =========================================================

export const configService = createApiService('config')
export const adminService  = createApiService('admin')
export const toolService   = createApiService('tools')

export default http
