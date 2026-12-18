import {
  ChartPie,
  ChevronDown,
  CircleCheck,
  Lightbulb,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  TriangleAlert,
} from 'lucide-react'
import type { ReactNode } from 'react'
import type { FeatureValues, PredictionResult } from '../../types/api'
import type { Feature } from '../../utils/features'
import { formatPercent } from '../../utils/format'

/** Shown with every result */
const DISCLAIMER =
  'This prediction is intended to support clinical decision-making and does not replace professional diagnosis.'

/** Below this confidence, the card says the result is uncertain. */
const LOW_CONFIDENCE = 0.7

const LOOKS = {
  Benign: {
    meaning: '(Non-cancerous)',
    sentence: 'these cells look benign',
    advice: 'Interpret it together with the clinical examination and imaging findings.',
    headerIcon: CircleCheck,
    shield: ShieldCheck,
    header: 'from-[#024342] to-[#01322c]',
    headerIconColor: 'text-emerald-300',
    shieldColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
    bar: 'from-emerald-700 to-emerald-500',
    tipBox: 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40',
  },
  Malignant: {
    meaning: '(Cancerous)',
    sentence: 'these cells look malignant',
    advice: 'Confirmation by histopathology is recommended before any treatment decision.',
    headerIcon: TriangleAlert,
    shield: ShieldAlert,
    header: 'from-[#5f0b2c] to-[#430720]',
    headerIconColor: 'text-rose-300',
    shieldColor: 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300',
    bar: 'from-rose-700 to-rose-500',
    tipBox: 'border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/40',
  },
}

interface ResultCardProps {
  result: PredictionResult | null
  error: string | null
  loading: boolean
  /** The measurements that were sent, and their labels */
  values: FeatureValues | null
  features: Feature[]
  onCheckAnother: () => void
}

export function ResultCard({
  result,
  error,
  loading,
  values,
  features,
  onCheckAnother,
}: ResultCardProps) {
  return (
    // aria-live: screen readers read the result out when it appears
    <section
      aria-live="polite"
      aria-busy={loading}
      className="overflow-hidden rounded-xl border border-line/60 bg-surface shadow-sm"
    >
      {result && values && !loading ? (
        <Result
          result={result}
          values={values}
          features={features}
          onCheckAnother={onCheckAnother}
        />
      ) : (
        <>
          <Header color="from-navy to-[#1a2041]">
            <ChartPie size={30} className="text-indigo-200" aria-hidden="true" />
          </Header>
          <Message error={error} loading={loading} />
        </>
      )}
    </section>
  )
}

function Header({ color, children }: { color: string; children: ReactNode }) {
  return (
    <div className={`flex h-18 items-center gap-4 bg-linear-to-r px-6 text-white ${color}`}>
      {children}
      <h2 className="text-[21px] font-medium">Prediction Result</h2>
    </div>
  )
}

function Message({ error, loading }: { error: string | null; loading: boolean }) {
  if (loading) {
    return (
      <div className="animate-pulse space-y-5 p-6">
        <span className="sr-only">Analyzing the measurements…</span>
        <div className="h-12 w-1/2 rounded-lg bg-canvas" />
        <div className="h-5 w-2/3 rounded-lg bg-canvas" />
        <div className="h-4 rounded-full bg-canvas" />
        <div className="h-20 rounded-xl bg-canvas" />
      </div>
    )
  }
  if (error) {
    return (
      <div role="alert" className="m-6 rounded-xl bg-rose-50 p-4 dark:bg-rose-950/40">
        <p className="font-semibold text-malignant">No prediction was made</p>
        <p className="mt-1">{error}</p>
      </div>
    )
  }
  return (
    <div className="px-6 py-14 text-center">
      <p className="text-lg font-semibold">No result yet</p>
      <p className="mx-auto mt-1 max-w-xs text-muted">
        Enter the patient’s measurements and press “Predict Diagnosis” to see what the model thinks.
      </p>
    </div>
  )
}

interface ResultProps {
  result: PredictionResult
  values: FeatureValues
  features: Feature[]
  onCheckAnother: () => void
}

function Result({ result, values, features, onCheckAnother }: ResultProps) {
  const look = LOOKS[result.prediction]
  const HeaderIcon = look.headerIcon
  const Shield = look.shield
  const percent = formatPercent(result.confidence)
  const uncertain = result.confidence < LOW_CONFIDENCE

  return (
    <>
      <Header color={look.header}>
        <HeaderIcon size={34} className={look.headerIconColor} aria-hidden="true" />
      </Header>

      <div className="flex items-center justify-between gap-3 border-b border-line/60 p-6">
        <div>
          {result.patient_id && (
            <p className="text-sm font-medium text-muted">Patient {result.patient_id}</p>
          )}
          <p className="text-[44px] leading-tight font-bold tracking-tight sm:text-5xl">
            <span className={result.prediction === 'Benign' ? 'text-benign' : 'text-malignant'}>
              {result.prediction}
            </span>
          </p>
          <p className="text-xl font-semibold whitespace-nowrap sm:text-2xl">{look.meaning}</p>
        </div>
        <span
          className={`grid size-20 shrink-0 place-items-center rounded-full sm:size-24 ${look.shieldColor}`}
        >
          <Shield strokeWidth={1.5} className="size-3/4" aria-hidden="true" />
        </span>
      </div>

      <div className="space-y-5 px-6 pt-4 pb-6">
        <div>
          <p className="text-lg">
            Confidence: <strong className="text-[22px]">{percent}</strong>
          </p>
          <div className="mt-2 h-4 overflow-hidden rounded-full border border-line bg-canvas">
            <div
              className={`h-full animate-grow rounded-full bg-linear-to-r ${look.bar}`}
              style={{ width: `${result.confidence * 100}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-muted">
            The model is {percent} confident that {look.sentence}.
          </p>
        </div>

        {uncertain && (
          <p className="flex gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
            <TriangleAlert size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
            The model is not sure about this patient. Check the measurements, and use all 30 in
            Advanced if you can.
          </p>
        )}

        <div className={`flex gap-3.5 rounded-xl border p-4 ${look.tipBox}`}>
          <Lightbulb size={26} className="mt-0.5 shrink-0" aria-hidden="true" />
          <div className="leading-6">
            <p className="font-medium">{DISCLAIMER}</p>
            <p>{look.advice}</p>
          </div>
        </div>

        <Details title="What does this mean?">
          <p>
            The model compared these {result.features_used} measurements with 569 real cases whose
            diagnosis is known. The confidence is the probability it gives to its answer:{' '}
            {formatPercent(result.probability_benign)} benign and{' '}
            {formatPercent(result.probability_malignant)} malignant. A higher number means the
            measurements look more like one group than the other. It is not a certainty.
          </p>
        </Details>

        <Details title={`Show the ${result.features_used} measurements used`}>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5">
            {features
              .filter((f) => f.name in values)
              .map((f) => (
                <div
                  key={f.name}
                  className="flex justify-between gap-2 border-b border-line/50 py-1"
                >
                  <dt className="text-muted">{f.label}</dt>
                  <dd className="font-medium tabular-nums">{values[f.name]}</dd>
                </div>
              ))}
          </dl>
        </Details>

        <button
          type="button"
          onClick={onCheckAnother}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-line py-3 font-medium transition-colors hover:bg-canvas"
        >
          <RotateCcw size={18} aria-hidden="true" />
          Check another patient
        </button>
      </div>
    </>
  )
}

/** A section that opens and closes. <details> does this without any JavaScript. */
function Details({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group rounded-xl border border-line/60 text-sm">
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-medium select-none">
        {title}
        <ChevronDown
          size={18}
          className="transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="px-4 pb-4 leading-6">{children}</div>
    </details>
  )
}
