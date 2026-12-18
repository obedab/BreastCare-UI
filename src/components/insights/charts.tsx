import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { ModelReport } from '../../types/api'
import { formatPercent } from '../../utils/format'
import { MODEL_COLORS } from './colors'

// CSS variables follow the light or dark theme automatically
const AXIS = { stroke: 'var(--color-muted)', fontSize: 12 }
const GRID = 'var(--color-line)'
const TOOLTIP = {
  contentStyle: {
    background: 'var(--color-surface)',
    border: '1px solid var(--color-line)',
    borderRadius: 8,
    color: 'var(--color-ink)',
  },
}

/** Test scores of the three models, side by side */
export function ComparisonChart({ models }: { models: ModelReport[] }) {
  const metrics = [
    ['accuracy', 'Accuracy'],
    ['recall', 'Recall'],
    ['precision', 'Precision'],
    ['f1', 'F1'],
  ] as const
  const data = metrics.map(([key, label]) => ({
    metric: label,
    ...Object.fromEntries(models.map((m) => [m.name, m.test[key]])),
  }))

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey="metric" tick={AXIS} stroke={GRID} />
        <YAxis
          domain={[0.8, 1]}
          tickFormatter={(v) => `${Math.round(v * 100)}%`}
          tick={AXIS}
          stroke={GRID}
        />
        <Tooltip
          {...TOOLTIP}
          formatter={(v) => formatPercent(Number(v))}
          cursor={{ fill: 'var(--color-canvas)' }}
        />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        {models.map((m) => (
          <Bar key={m.name} dataKey={m.name} fill={MODEL_COLORS[m.name]} radius={[4, 4, 0, 0]} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  )
}

/** ROC curve: how many cancers are found (up) for how many false alarms (right) */
export function RocChart({ models }: { models: ModelReport[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart margin={{ top: 8, right: 12, left: -8, bottom: 16 }}>
        <CartesianGrid stroke={GRID} />
        <XAxis
          type="number"
          dataKey="fpr"
          domain={[0, 1]}
          tick={AXIS}
          stroke={GRID}
          label={{
            value: 'False alarm rate',
            position: 'insideBottom',
            offset: -10,
            fill: 'var(--color-muted)',
            fontSize: 12,
          }}
        />
        <YAxis type="number" domain={[0, 1]} tick={AXIS} stroke={GRID} />
        <Tooltip
          {...TOOLTIP}
          formatter={(v) => formatPercent(Number(v))}
          labelFormatter={(v) => `False alarms: ${formatPercent(Number(v))}`}
        />
        <Legend verticalAlign="top" wrapperStyle={{ fontSize: 12 }} />
        {/* The diagonal: a model that guesses at random */}
        <Line
          data={[
            { fpr: 0, tpr: 0 },
            { fpr: 1, tpr: 1 },
          ]}
          dataKey="tpr"
          name="Random guess"
          stroke="var(--color-muted)"
          strokeDasharray="4 4"
          dot={false}
          legendType="none"
          isAnimationActive={false}
        />
        {models.map((m) => (
          <Line
            key={m.name}
            data={m.test.roc_curve}
            dataKey="tpr"
            name={`${m.name} (AUC ${m.test.roc_auc.toFixed(3)})`}
            stroke={MODEL_COLORS[m.name]}
            strokeWidth={2}
            dot={false}
            type="stepAfter"
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}
