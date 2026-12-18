import { SIGNED_OUT_EVENT, clearToken, getToken } from '../auth/session'
import type {
  AuthResult,
  BatchResult,
  FeatureValues,
  HistoryDetail,
  HistoryPage,
  HistoryStats,
  Health,
  Insights,
  ModelInfo,
  PredictionResult,
  SignupDetails,
  User,
} from '../types/api'

// '/api' in development (Vite passes it on). Set VITE_API_URL when deploying.
const API_URL = import.meta.env.VITE_API_URL ?? '/api'

/** An error whose message can be shown to the user. */
export class ApiError extends Error {}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  // Every request carries the sign-in token, if there is one
  const token = getToken()
  const headers = new Headers(options.headers)
  if (token) headers.set('Authorization', `Bearer ${token}`)

  let response: Response
  let body: unknown
  try {
    response = await fetch(API_URL + path, { ...options, headers })
    body = response.status === 204 ? null : await response.json()
  } catch {
    // No answer, or an answer that did not come from our API
    throw new ApiError('The BreastCare API is not responding. Check that it is running.')
  }
  if (response.status === 401 && token) {
    // The sign-in expired or was ended: go back to the sign-in page
    clearToken()
    window.dispatchEvent(new Event(SIGNED_OUT_EVENT))
  }
  if (!response.ok) throw new ApiError(errorMessage(body))
  return body as T
}

/** FastAPI sends `detail` as a text, or as a list with one entry per wrong field. */
function errorMessage(body: unknown): string {
  const detail = (body as { detail?: unknown } | null)?.detail
  if (typeof detail === 'string') return detail
  if (Array.isArray(detail)) {
    return detail.map((e) => `${e.loc.at(-1)}: ${e.msg}`).join('. ')
  }
  return 'Something went wrong. Please try again.'
}

function postJson<T>(path: string, data: unknown): Promise<T> {
  return request<T>(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}

export const getHealth = () => request<Health>('/health')

export const signup = (details: SignupDetails) => postJson<AuthResult>('/auth/signup', details)
export const login = (email: string, password: string) =>
  postJson<AuthResult>('/auth/login', { email, password })
export const getMe = () => request<User>('/auth/me')
export const logout = () => request<null>('/auth/logout', { method: 'POST' })

export const predictQuick = (values: FeatureValues, patientId = '') =>
  postJson<PredictionResult>('/predict/quick', { ...values, patient_id: patientId })

export const predictAdvanced = (values: FeatureValues, patientId = '') =>
  postJson<PredictionResult>('/predict', { ...values, patient_id: patientId })

export const getModelInfo = () => request<ModelInfo>('/model-info')

/** Send a CSV file. The browser sets the multipart Content-Type itself. */
export function predictBatch(file: File) {
  const form = new FormData()
  form.append('file', file)
  return request<BatchResult>('/predict/batch', { method: 'POST', body: form })
}

export const getInsights = () => request<Insights>('/insights')

export interface HistoryFilters {
  prediction?: 'Benign' | 'Malignant'
  source?: 'quick' | 'advanced' | 'csv'
  patient?: string // any part of the patient ID
  limit: number
  offset: number
}

export function getHistory(filters: HistoryFilters) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined) params.set(key, String(value))
  }
  return request<HistoryPage>(`/history?${params}`)
}

export const getHistoryStats = () => request<HistoryStats>('/history/stats')
export const getHistoryRecord = (id: number) => request<HistoryDetail>(`/history/${id}`)
export const deleteHistoryRecord = (id: number) =>
  request<null>(`/history/${id}`, { method: 'DELETE' })
export const clearHistory = () => request<null>('/history', { method: 'DELETE' })
