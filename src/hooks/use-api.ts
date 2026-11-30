
import { useCallback, useState } from 'react'
import type { AxiosResponse } from 'axios'

import {
  handleApiError,
  type ApiError,
} from '@/services/api/error-handler'

interface UseApiResult<T> {
  data: T | null
  loading: boolean
  error: ApiError | null
  execute: (request: () => Promise<AxiosResponse<T>>) => Promise<T>
  reset: () => void
}

export function useApi<T>(): UseApiResult<T> {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<ApiError | null>(null)

  const execute = useCallback(
    async (request: () => Promise<AxiosResponse<T>>) => {
      setLoading(true)
      setError(null)

      try {
        const response = await request()
        setData(response.data)

        return response.data
      } catch (err) {
        const apiError = handleApiError(err)
        setError(apiError)

        throw apiError
      } finally {
        setLoading(false)
      }
    },
    [],
  )

  const reset = useCallback(() => {
    setData(null)
    setError(null)
    setLoading(false)
  }, [])

  return {
    data,
    loading,
    error,
    execute,
    reset,
  }
}
