import { LoaderCircle, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ApiError, getHistoryRecord } from '../../services/api'
import type { HistoryDetail } from '../../types/api'
import { ADVANCED_GROUPS } from '../../utils/features'
import { formatPercent } from '../../utils/format'
import { SOURCE_LABELS } from './labels'

const FEATURES = ADVANCED_GROUPS.flatMap((group) => group.features)

/** A window with one saved prediction and every measurement that was entered. */
export function RecordDialog({ id, onClose }: { id: number; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [record, setRecord] = useState<HistoryDetail | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // showModal() opens <dialog> above the page, traps the keyboard focus, and closes on Esc
    dialog.current?.showModal()
    getHistoryRecord(id).then(setRecord, (e) =>
      setError(e instanceof ApiError ? e.message : 'This record could not be loaded.'),
    )
  }, [id])

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="record-title"
      className="m-auto w-[min(40rem,calc(100%-2rem))] rounded-2xl border border-line bg-surface p-0 text-ink shadow-xl backdrop:bg-navy/60"
    >
      <div className="flex items-center justify-between border-b border-line/60 px-5 py-4">
        <h2 id="record-title" className="text-lg font-semibold">
          Prediction #{id}
        </h2>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Close"
          className="rounded-lg p-1.5 hover:bg-canvas"
        >
          <X size={20} />
        </button>
      </div>

      <div className="max-h-[70vh] overflow-y-auto p-5">
        {error && <p className="text-malignant">{error}</p>}
        {!record && !error && (
          <p className="flex items-center gap-2 text-muted">
            <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
            Loading…
          </p>
        )}
        {record && (
          <>
            <p className="text-2xl font-bold">
              <span className={record.prediction === 'Benign' ? 'text-benign' : 'text-malignant'}>
                {record.prediction}
              </span>{' '}
              · {formatPercent(record.confidence)}
            </p>
            <p className="mt-1 text-sm text-muted">
              {record.patient_id && <>Patient {record.patient_id} · </>}
              {new Date(record.created_at).toLocaleString()} · {SOURCE_LABELS[record.source]} ·{' '}
              {Object.keys(record.features).length} measurements
            </p>

            <dl className="mt-5 grid gap-x-6 sm:grid-cols-2">
              {FEATURES.filter((f) => f.name in record.features).map((f) => (
                <div
                  key={f.name}
                  className="flex justify-between gap-3 border-b border-line/50 py-1.5 text-sm"
                >
                  <dt className="text-muted">{f.label}</dt>
                  <dd className="font-medium tabular-nums">{record.features[f.name]}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </div>
    </dialog>
  )
}
