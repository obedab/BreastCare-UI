import type { ModelReport } from '../../types/api'

/** The 114 test patients, split by real diagnosis (rows) and model answer (columns). */
export function ConfusionMatrix({ matrix }: { matrix: ModelReport['test']['confusion_matrix'] }) {
  const cells = [
    { value: matrix.true_benign, label: 'Correct: benign', good: true },
    { value: matrix.false_malignant, label: 'False alarm', good: false },
    { value: matrix.false_benign, label: 'Missed cancer', good: false },
    { value: matrix.true_malignant, label: 'Correct: malignant', good: true },
  ]

  return (
    <div className="grid grid-cols-[auto_1fr_1fr] gap-2 text-sm">
      <span />
      <span className="text-center text-muted">Predicted benign</span>
      <span className="text-center text-muted">Predicted malignant</span>
      {['Really benign', 'Really malignant'].map((rowLabel, row) => (
        <div key={rowLabel} className="contents">
          <span className="self-center pr-2 text-right text-muted">{rowLabel}</span>
          {cells.slice(row * 2, row * 2 + 2).map((cell) => (
            <div
              key={cell.label}
              className={`rounded-xl p-4 text-center ${
                cell.good
                  ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : cell.value > 0
                    ? 'bg-rose-50 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
                    : 'bg-canvas text-muted'
              }`}
            >
              <p className="text-3xl font-bold tabular-nums">{cell.value}</p>
              <p className="text-xs">{cell.label}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
