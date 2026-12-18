/** The JSON that the FastAPI backend returns. Keep in step with app/schemas/ in the API. */

export type ModelStatus = 'ready' | 'missing' | 'error'

export interface Health {
  status: 'ok'
  model_status: ModelStatus
  quick_model_status: ModelStatus
}
