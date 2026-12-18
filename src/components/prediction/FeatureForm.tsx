import { ChartColumn, IdCard, LoaderCircle, Sparkles } from 'lucide-react'
import { useState, type ReactNode, type SubmitEvent } from 'react'
import type { FeatureValues } from '../../types/api'
import { validate, type FeatureGroup } from '../../utils/features'

interface FeatureFormProps {
  subtitle: string
  /** The Quick / Advanced buttons */
  tabs: ReactNode
  groups: FeatureGroup[]
  note: string
  loading: boolean
  onSubmit: (values: FeatureValues, patientId: string) => void
}

/** A form for any list of measurements: 10 for Quick Input, 30 later for Advanced. */
export function FeatureForm({ subtitle, tabs, groups, note, loading, onSubmit }: FeatureFormProps) {
  const features = groups.flatMap((group) => group.features)
  // What the user typed, kept as text so "0." or "" can be typed freely
  const [values, setValues] = useState<Record<string, string>>({})
  const [patientId, setPatientId] = useState('')
  // Errors appear only after the first try, not while the user is still typing
  const [showErrors, setShowErrors] = useState(false)

  function errorOf(name: string) {
    const feature = features.find((f) => f.name === name)!
    return showErrors ? validate(feature, values[name] ?? '') : null
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault() // stop the browser from reloading the page
    const firstWrong = features.find((f) => validate(f, values[f.name] ?? ''))
    if (firstWrong) {
      setShowErrors(true)
      document.getElementById(firstWrong.name)?.focus()
      return
    }
    onSubmit(
      Object.fromEntries(features.map((f) => [f.name, Number(values[f.name])])),
      patientId.trim(),
    )
  }

  function fillExample() {
    setValues(Object.fromEntries(features.map((f) => [f.name, f.example])))
  }

  function clear() {
    setValues({})
    setPatientId('')
    setShowErrors(false)
  }

  return (
    <form id="feature-form" onSubmit={handleSubmit} noValidate className="scroll-mt-20">
      <div className="rounded-xl border border-line/60 bg-surface p-4 shadow-sm sm:p-5">
        <h2 className="flex items-center gap-4 text-[21px] font-semibold">
          <ChartColumn
            size={28}
            className="text-nav-active dark:text-indigo-300"
            aria-hidden="true"
          />
          Input Tumor Features
        </h2>
        <p className="mt-1 text-muted">{subtitle}</p>
        <div className="mt-4">{tabs}</div>

        <div className="mt-4 flex gap-4 text-sm font-medium text-nav-active dark:text-indigo-300">
          <button type="button" onClick={fillExample} className="hover:underline">
            Try a sample patient
          </button>
          <button type="button" onClick={clear} className="hover:underline">
            Clear
          </button>
        </div>

        <div className="mt-5 max-w-sm">
          <label htmlFor="patient_id" className="flex items-center gap-2 text-[12.5px] font-medium">
            <IdCard size={16} className="text-muted" aria-hidden="true" />
            Patient ID <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="patient_id"
            autoComplete="off"
            maxLength={64}
            placeholder="Hospital case or sample number"
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            aria-describedby="patient_id-hint"
            className="mt-1.5 h-9.75 w-full rounded-lg border border-line bg-surface px-3 placeholder:text-muted/60 focus:ring-2 focus:ring-tab/40 focus:outline-none"
          />
          <p id="patient_id-hint" className="mt-1 text-xs text-muted">
            Used to find this result in History. Never enter the patient&apos;s name.
          </p>
        </div>

        {groups.map((group) => (
          // @container: the grid adapts to the card's width, not the screen's
          <fieldset key={group.title} className="@container mt-5 mb-5">
            <legend className={groups.length === 1 ? 'sr-only' : 'mb-3 text-sm text-muted'}>
              <span className="font-semibold text-ink">{group.title}</span> · {group.description}
            </legend>

            <div className="grid grid-cols-2 gap-x-3 gap-y-4 @md:grid-cols-3 @[44rem]:grid-cols-5">
              {group.features.map(({ name, label, example }) => {
                const error = errorOf(name)
                return (
                  <div key={name}>
                    <label
                      htmlFor={name}
                      className="block text-[12.5px] font-medium tracking-tight whitespace-nowrap"
                    >
                      {label}
                    </label>
                    <input
                      id={name}
                      inputMode="decimal"
                      autoComplete="off"
                      placeholder={`e.g. ${example}`}
                      value={values[name] ?? ''}
                      onChange={(e) => setValues({ ...values, [name]: e.target.value })}
                      aria-invalid={error !== null}
                      aria-describedby={error ? `${name}-error` : undefined}
                      className={`mt-1.5 h-9.75 w-full rounded-lg border bg-surface px-3 placeholder:text-muted/60 focus:ring-2 focus:ring-tab/40 focus:outline-none ${
                        error ? 'border-malignant' : 'border-line'
                      }`}
                    />
                    {error && (
                      <p id={`${name}-error`} className="mt-1 text-xs text-malignant">
                        {error}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </fieldset>
        ))}

        <p className="rounded-xl bg-blue-50 px-4 py-3 text-[13px] text-nav-active dark:bg-blue-950/50 dark:text-blue-200">
          {note}
        </p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-5 flex h-15 w-full items-center justify-center gap-2.5 rounded-xl bg-linear-to-r from-[#3d39d6] to-[#3e6bf7] text-[17px] font-medium text-white shadow-sm transition hover:brightness-110 disabled:opacity-70"
      >
        {loading ? (
          <LoaderCircle size={20} className="animate-spin" aria-hidden="true" />
        ) : (
          <Sparkles size={20} aria-hidden="true" />
        )}
        {loading ? 'Analyzing the measurements…' : 'Predict Diagnosis'}
      </button>
    </form>
  )
}
