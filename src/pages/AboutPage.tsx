import { ClipboardList, Cpu, Database, TriangleAlert } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { getModelInfo } from '../services/api'
import type { ModelInfo } from '../types/api'
import { formatPercent } from '../utils/format'

export function AboutPage() {
  const [info, setInfo] = useState<ModelInfo | null>(null)

  useEffect(() => {
    getModelInfo().then(setInfo, () => setInfo(null))
  }, [])

  return (
    <div className="max-w-4xl space-y-6 px-4 py-7 sm:px-6 lg:pl-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">About BreastCare</h1>
        <p className="mt-2 text-lg text-muted">
          BreastCare estimates whether a breast mass is benign or malignant from cell measurements
          taken from a fine needle aspiration (FNA) image. It is built to support clinical
          decision-making and does not replace professional diagnosis.
        </p>
      </div>

      <Section icon={ClipboardList} title="How to use it">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            Enter the cell measurements from the FNA image analysis, or upload them as a CSV file.
          </li>
          <li>
            Read the result and its confidence. Results below 70% confidence are marked as
            uncertain.
          </li>
          <li>Interpret it with the clinical examination, imaging and histopathology.</li>
        </ol>
      </Section>

      <Section icon={Cpu} title="The models">
        <p>
          Two models were trained and compared with Logistic Regression, Support Vector Machine and
          Random Forest. Each was chosen by its malignant recall, the share of cancers it finds.
        </p>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {info ? (
            [
              { label: 'Advanced input', model: info.full },
              { label: 'Quick input', model: info.quick },
            ].map(({ label, model }) => (
              <li key={label} className="rounded-xl bg-canvas p-4">
                <p className="font-semibold">{label}</p>
                <p className="text-sm text-muted">
                  {model.name}, {model.features} measurements
                </p>
                <p className="mt-2 text-sm">
                  Test accuracy <strong>{formatPercent(model.test_accuracy)}</strong> · recall{' '}
                  <strong>{formatPercent(model.test_recall)}</strong>
                </p>
              </li>
            ))
          ) : (
            <li className="text-sm text-muted">
              The model details appear when the API is running.
            </li>
          )}
        </ul>
      </Section>

      <Section icon={Database} title="The data">
        <p>
          The Wisconsin Diagnostic Breast Cancer dataset: 569 patients (357 benign, 212 malignant)
          from the University of Wisconsin Hospitals. Each patient has 30 measurements describing
          the cell nuclei: the average, the variation and the most abnormal values of 10
          characteristics such as radius, texture and concavity. The models were tested on 114
          patients they never saw during training.
        </p>
      </Section>

      <Section icon={TriangleAlert} title="Before you rely on a result" warning>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Performance was measured on 569 patients from one centre. Compare the results with
            confirmed local cases before routine use.
          </li>
          <li>
            Measurements must be produced the same way as in the dataset. Values from other methods
            can give unreliable results.
          </li>
          <li>
            Even the best model missed 3 of the 42 cancers in the test set. A benign result never
            rules out cancer.
          </li>
          <li>
            Identify patients by the hospital case or sample number, never by name. Everyone who
            uses BreastCare can see the history.
          </li>
        </ul>
      </Section>
    </div>
  )
}

interface SectionProps {
  icon: typeof Cpu
  title: string
  warning?: boolean
  children: ReactNode
}

function Section({ icon: Icon, title, warning = false, children }: SectionProps) {
  return (
    <section
      className={`rounded-xl border p-5 leading-7 shadow-sm ${
        warning
          ? 'border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30'
          : 'border-line/60 bg-surface'
      }`}
    >
      <h2 className="mb-2 flex items-center gap-3 text-lg font-semibold">
        <Icon
          size={22}
          className={warning ? 'text-amber-600' : 'text-nav-active dark:text-indigo-300'}
          aria-hidden="true"
        />
        {title}
      </h2>
      {children}
    </section>
  )
}
