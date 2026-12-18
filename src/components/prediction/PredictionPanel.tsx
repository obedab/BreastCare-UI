import { useState } from 'react'
import { ApiError, predictQuick } from '../../services/api'
import type { FeatureValues, PredictionResult } from '../../types/api'
import { QUICK_GROUPS } from '../../utils/features'
import { formatPercent } from '../../utils/format'
import { FeatureForm } from './FeatureForm'

/** The input form, and the result next to it. */
export function PredictionPanel() {
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(values: FeatureValues) {
    setLoading(true)
    setResult(null)
    setError(null)
    try {
      setResult(await predictQuick(values))
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false) // runs after success and after failure
    }
  }

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[760fr_452fr]">
      <FeatureForm
        subtitle="Enter the 10 main values from the dataset."
        groups={QUICK_GROUPS}
        note="Quick Input uses a smaller model. Fill all 30 features in Advanced for a more accurate prediction."
        loading={loading}
        onSubmit={handleSubmit}
      />

      {/* Temporary: the designed result card replaces this in the next step */}
      <section
        aria-live="polite"
        className="rounded-xl border border-line/60 bg-surface p-6 shadow-sm"
      >
        <h2 className="text-[21px] font-medium">Prediction Result</h2>
        {loading && <p className="mt-3 text-muted">Analyzing…</p>}
        {error && <p className="mt-3 text-malignant">{error}</p>}
        {result && (
          <p className="mt-3 text-lg">
            <strong>{result.prediction}</strong> · confidence {formatPercent(result.confidence)}
          </p>
        )}
        {!loading && !error && !result && <p className="mt-3 text-muted">No result yet.</p>}
      </section>
    </div>
  )
}
