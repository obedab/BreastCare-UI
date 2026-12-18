import { LoaderCircle } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { ConfusionMatrix } from '../components/insights/ConfusionMatrix'
import { ComparisonChart, RocChart } from '../components/insights/charts'
import { MODEL_COLORS } from '../components/insights/colors'
import { ApiError, getInsights } from '../services/api'
import type { Insights } from '../types/api'
import { formatPercent } from '../utils/format'

type ModelSet = 'full' | 'quick'

const METRICS = [
  ['recall', 'Recall', 'Share of cancers the model found'],
  ['accuracy', 'Accuracy', 'Share of all patients classified correctly'],
  ['precision', 'Precision', 'Share of "malignant" answers that were right'],
  ['f1', 'F1-score', 'Balance of recall and precision'],
  ['roc_auc', 'ROC-AUC', 'How well it separates the two groups (1 is perfect)'],
] as const

export function InsightsPage() {
  const [insights, setInsights] = useState<Insights | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [modelSet, setModelSet] = useState<ModelSet>('full')

  useEffect(() => {
    getInsights().then(setInsights, (e) =>
      setError(e instanceof ApiError ? e.message : 'The results could not be loaded.'),
    )
  }, [])

  return (
    <div className="space-y-6 px-4 py-7 sm:px-6 lg:pl-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Model Insights</h1>
          <p className="mt-1 max-w-2xl text-muted">
            How well the models did on patients they never saw during training. Every number comes
            from the evaluation saved with the model.
          </p>
        </div>
        <div
          role="group"
          aria-label="Model"
          className="inline-flex rounded-full bg-surface p-1 shadow-sm"
        >
          {(['full', 'quick'] as const).map((set) => (
            <button
              key={set}
              type="button"
              aria-pressed={set === modelSet}
              onClick={() => setModelSet(set)}
              className={`h-9 rounded-full px-4 text-sm font-medium transition-colors ${
                set === modelSet ? 'bg-tab text-white' : 'text-muted hover:text-ink'
              }`}
            >
              {set === 'full' ? 'Advanced (30)' : 'Quick (10)'}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-rose-50 p-4 text-malignant dark:bg-rose-950/40">
          {error}
        </p>
      )}
      {!insights && !error && (
        <p className="flex items-center gap-2 text-muted">
          <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
          Loading the evaluation results…
        </p>
      )}
      {insights && <Report insights={insights} modelSet={modelSet} />}
    </div>
  )
}

function Report({ insights, modelSet }: { insights: Insights; modelSet: ModelSet }) {
  const comparison = insights[modelSet]
  const selected = comparison.models.find((m) => m.name === comparison.selected_model)!
  const { dataset } = insights

  return (
    <>
      <p className="text-sm text-muted">
        Model in use: <strong className="text-ink">{selected.name}</strong>, with{' '}
        {comparison.features} measurements. Tested on {dataset.test_rows} patients, trained on{' '}
        {dataset.train_rows}. Trained {new Date(insights.trained_at).toLocaleDateString()}.
      </p>

      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        {METRICS.map(([key, label, help]) => (
          <li
            key={key}
            className={`rounded-xl border bg-surface p-4 shadow-sm ${
              key === 'recall' ? 'border-tab' : 'border-line/60'
            }`}
          >
            <p className="text-sm text-muted">{label}</p>
            <p className="text-3xl font-bold tabular-nums">
              {key === 'roc_auc'
                ? selected.test[key].toFixed(3)
                : formatPercent(selected.test[key])}
            </p>
            <p className="mt-1 text-xs text-muted">{help}</p>
          </li>
        ))}
      </ul>

      <div className="grid gap-5 xl:grid-cols-2">
        <Card
          title="Confusion matrix"
          subtitle={`The ${dataset.test_rows} test patients, by real diagnosis and by the model's answer.`}
        >
          <ConfusionMatrix matrix={selected.test.confusion_matrix} />
        </Card>
        <Card
          title="ROC curve"
          subtitle="Higher and further left is better. The dashed line is a random guess."
        >
          <RocChart models={comparison.models} />
        </Card>
      </div>

      <div className="grid gap-5 xl:grid-cols-[2fr_1fr]">
        <Card
          title="Model comparison"
          subtitle="The model in use was chosen by its recall during training, not by these test scores."
        >
          <ComparisonChart models={comparison.models} />
          <ul className="mt-3 flex flex-wrap gap-2 text-xs">
            {comparison.models.map((m) => (
              <li
                key={m.name}
                className="flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1"
              >
                <span
                  className="size-2.5 rounded-full"
                  style={{ background: MODEL_COLORS[m.name] }}
                />
                {m.name}
                {m.name === comparison.selected_model && (
                  <strong className="text-tab">· in use</strong>
                )}
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Class distribution" subtitle={`All ${dataset.rows} patients in the dataset.`}>
          <Distribution benign={dataset.benign} malignant={dataset.malignant} />
        </Card>
      </div>
    </>
  )
}

function Distribution({ benign, malignant }: { benign: number; malignant: number }) {
  const total = benign + malignant
  const rows = [
    { label: 'Benign', value: benign, color: 'bg-emerald-500' },
    { label: 'Malignant', value: malignant, color: 'bg-rose-500' },
  ]
  return (
    <div className="space-y-5 pt-2">
      {rows.map(({ label, value, color }) => (
        <div key={label}>
          <div className="flex justify-between text-sm">
            <span>{label}</span>
            <span className="tabular-nums">
              {value} · {formatPercent(value / total)}
            </span>
          </div>
          <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-canvas">
            <div
              className={`h-full animate-grow rounded-full ${color}`}
              style={{ width: `${(value / total) * 100}%` }}
            />
          </div>
        </div>
      ))}
      <p className="text-xs text-muted">
        There are fewer malignant cases, which is why recall is watched closely.
      </p>
    </div>
  )
}

function Card({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children: ReactNode
}) {
  return (
    <section className="min-w-0 rounded-xl border border-line/60 bg-surface p-5 shadow-sm">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mb-4 text-sm text-muted">{subtitle}</p>
      {children}
    </section>
  )
}
