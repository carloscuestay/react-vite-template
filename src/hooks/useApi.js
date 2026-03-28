// ============================================================
//  useApi – Hook genérico para llamadas a la API
// ============================================================
import { useState, useCallback } from 'react'

/**
 * @param {Function} apiFunction – función del service a ejecutar
 * @returns {{ data, loading, error, execute }}
 */
export function useApi(apiFunction) {
  const [data,    setData]    = useState(null)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)

  const execute = useCallback(async (...args) => {
    setLoading(true)
    setError(null)
    try {
      const result = await apiFunction(...args)
      setData(result)
      return { data: result, error: null }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Error inesperado'
      setError(msg)
      return { data: null, error: msg }
    } finally {
      setLoading(false)
    }
  }, [apiFunction])

  const reset = useCallback(() => {
    setData(null)
    setError(null)
    setLoading(false)
  }, [])

  return { data, loading, error, execute, reset }
}
