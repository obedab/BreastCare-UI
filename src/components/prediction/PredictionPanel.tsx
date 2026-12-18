import { useState } from 'react'
import { ApiError, predictQuick } from '../../services/api'
import type { FeatureValues, PredictionResult } from '../../types/api'
import { QUICK_GROUPS } from '../../utils/features'
import { FeatureForm } from './FeatureForm'
import { ResultCard } from './ResultCard'

/** The input form, and the result next to it. */
export function PredictionPanel() {
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [sentValues, setSentValues] = useState<FeatureValues | null>(null)
  // Changing the key gives the form a fresh, empty start
  const [formKey, setFormKey] = useState(0)

  async function handleSubmit(values: FeatureValues) {
    setLoading(true)
    setResult(null)
    setError(null)
    setSentValues(values)
    try {
      setResult(await predictQuick(values))
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false) // runs after success and after failure
    }
  }

  function checkAnother() {
    setResult(null)
    setError(null)
    setSentValues(null)
    setFormKey((key) => key + 1)
    document.getElementById('feature-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[760fr_452fr]">
      <FeatureForm
        key={formKey}
        subtitle="Enter the measurements from the patient’s cell sample, as reported from the microscope image."
        groups={QUICK_GROUPS}
        note="Quick Input uses a smaller model. Fill all 30 features in Advanced for a more accurate prediction."
        loading={loading}
        onSubmit={handleSubmit}
      />

      <ResultCard
        result={result}
        error={error}
        loading={loading}
        values={sentValues}
        features={QUICK_GROUPS.flatMap((group) => group.features)}
        onCheckAnother={checkAnother}
      />
    </div>
  )
}
