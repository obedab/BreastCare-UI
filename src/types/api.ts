/** The JSON that the FastAPI backend returns. Keep in step with app/schemas/ in the API. */

export type ModelStatus = 'ready' | 'missing' | 'error'

export interface Health {
  status: 'ok'
  model_status: ModelStatus
  quick_model_status: ModelStatus
}

/** The measurements sent to the API, for example { radius_mean: 14.32 } */
export type FeatureValues = Record<string, number>

export interface PredictionResult {
  id: number | null
  prediction: 'Benign' | 'Malignant'
  confidence: number
  probability_benign: number
  probability_malignant: number
  features_used: number
  disclaimer: string
}

export interface ModelSummary {
  status: ModelStatus
  name: string
  features: number
  test_accuracy: number
  test_recall: number
}

export interface ModelInfo {
  trained_at: string
  full: ModelSummary
  quick: ModelSummary
}

export interface RowPrediction {
  row: number // 1 is the first row under the header
  prediction: 'Benign' | 'Malignant'
  confidence: number
  probability_benign: number
  probability_malignant: number
}

export interface BatchResult {
  total: number
  benign: number
  malignant: number
  results: RowPrediction[]
  errors: { row: number; problems: string[] }[]
  disclaimer: string
}
