import { useState } from 'react'
import { ApiError, predictAdvanced, predictQuick } from '../../services/api'
import type { FeatureValues, PredictionResult } from '../../types/api'
import { ADVANCED_GROUPS, QUICK_GROUPS } from '../../utils/features'
import { CsvUpload } from './CsvUpload'
import { FeatureForm } from './FeatureForm'
import { ResultCard } from './ResultCard'

/** Everything that differs between the two tabs */
const TABS = {
  quick: {
    label: 'Quick Input',
    subtitle:
      'Enter the 10 main measurements from the patient’s cell sample, as reported from the microscope image.',
    note: 'Quick Input uses a smaller model. Fill all 30 measurements in Advanced for a more accurate prediction.',
    groups: QUICK_GROUPS,
    predict: predictQuick,
  },
  advanced: {
    label: 'Advanced',
    subtitle:
      'Enter all 30 measurements from the patient’s cell sample: the average, the variation and the most abnormal cells.',
    note: 'All 30 measurements are needed here. This uses our most accurate model.',
    groups: ADVANCED_GROUPS,
    predict: predictAdvanced,
  },
  csv: {
    label: 'Upload CSV',
    subtitle: '',
    note: '',
    groups: [],
    predict: predictAdvanced,
  },
}

type TabName = keyof typeof TABS

/** The input form with its tabs, and the result next to it. */
export function PredictionPanel() {
  const [tabName, setTabName] = useState<TabName>('quick')
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [sentValues, setSentValues] = useState<FeatureValues | null>(null)
  // Changing the key gives the form a fresh, empty start
  const [formKey, setFormKey] = useState(0)
  const tab = TABS[tabName]

  function reset() {
    setResult(null)
    setError(null)
    setSentValues(null)
    setFormKey((key) => key + 1)
  }

  function changeTab(name: TabName) {
    setTabName(name)
    reset()
  }

  async function handleSubmit(values: FeatureValues, patientId: string) {
    setLoading(true)
    setResult(null)
    setError(null)
    setSentValues(values)
    try {
      setResult(await tab.predict(values, patientId))
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false) // runs after success and after failure
    }
  }

  function checkAnother() {
    reset()
    document.getElementById('feature-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  const tabs = (
    <div
      role="group"
      aria-label="Input method"
      className="grid w-full grid-cols-3 rounded-full bg-canvas p-1 sm:inline-flex sm:w-auto"
    >
      {(Object.keys(TABS) as TabName[]).map((name) => (
        <button
          key={name}
          type="button"
          aria-pressed={name === tabName}
          disabled={loading}
          onClick={() => changeTab(name)}
          className={`h-9 rounded-full px-2 text-[13px] font-medium whitespace-nowrap transition-colors sm:px-5 sm:text-sm ${
            name === tabName ? 'bg-tab text-white shadow-sm' : 'text-muted hover:text-ink'
          }`}
        >
          {TABS[name].label}
        </button>
      ))}
    </div>
  )

  if (tabName === 'csv') {
    return (
      <div className="grid items-start gap-5 xl:grid-cols-[760fr_452fr]">
        <CsvUpload tabs={tabs} />
      </div>
    )
  }

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[760fr_452fr]">
      <FeatureForm
        key={`${tabName}-${formKey}`}
        subtitle={tab.subtitle}
        tabs={tabs}
        groups={tab.groups}
        note={tab.note}
        loading={loading}
        onSubmit={handleSubmit}
      />

      <ResultCard
        result={result}
        error={error}
        loading={loading}
        values={sentValues}
        features={tab.groups.flatMap((group) => group.features)}
        onCheckAnother={checkAnother}
      />
    </div>
  )
}
