/** The JSON that the FastAPI backend returns. Keep in step with app/schemas/ in the API. */

export type ModelStatus = 'ready' | 'missing' | 'error'

export interface Health {
  status: 'ok'
  model_status: ModelStatus
  quick_model_status: ModelStatus
}

/** The measurements sent to the API, for example { radius_mean: 14.32 } */
export type FeatureValues = Record<string, number>

export interface User {
  id: number
  full_name: string
  email: string
  institution: string
  role: string
}

export interface SignupDetails {
  full_name: string
  email: string
  institution: string
  role: string
  password: string
}

export interface AuthResult {
  token: string
  expires_at: string
  user: User
}

export interface PredictionResult {
  id: number | null
  patient_id: string | null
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
  patient_id: string | null // from the file's patient ID column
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
  errors: { row: number; patient_id: string | null; problems: string[] }[]
  disclaimer: string
}

export interface Scores {
  accuracy: number
  precision: number
  recall: number
  f1: number
  roc_auc: number
}

export interface ModelReport {
  name: string
  cross_validation: Scores
  test: Scores & {
    confusion_matrix: {
      true_benign: number
      false_malignant: number
      false_benign: number
      true_malignant: number
    }
    roc_curve: { fpr: number; tpr: number }[]
  }
}

export interface ModelComparison {
  features: number
  selected_model: string
  models: ModelReport[]
}

export interface Insights {
  trained_at: string
  dataset: {
    rows: number
    benign: number
    malignant: number
    train_rows: number
    test_rows: number
  }
  full: ModelComparison
  quick: ModelComparison
}

export type Source = 'quick' | 'advanced' | 'csv'

export interface HistoryItem {
  id: number
  created_at: string
  source: Source
  patient_id: string | null
  prediction: 'Benign' | 'Malignant'
  confidence: number
  probability_benign: number
  probability_malignant: number
}

export interface HistoryDetail extends HistoryItem {
  features: FeatureValues
}

export interface HistoryPage {
  total: number
  items: HistoryItem[]
}

export interface HistoryStats {
  total: number
  benign: number
  malignant: number
}
