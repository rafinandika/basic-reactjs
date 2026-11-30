
import axios from 'axios'
import type { ApiErrorResponse } from '@/types/api'

export interface ApiError {
  status: number | null
  message: string
  errors: Record<string, string[]>
}

export function handleApiError(error: unknown): ApiError {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const status = error.response?.status
    const response = error.response?.data

    return {
      status: status ?? null,
      message: response?.message ?? error.message ?? 'Terjadi kesalahan.',
      errors: response?.errors ?? {},
    }
  }

  return {
    status: null,
    message: error instanceof Error
      ? error.message
      : 'Terjadi kesalahan yang tidak diketahui.',
    errors: {},
  }
}
