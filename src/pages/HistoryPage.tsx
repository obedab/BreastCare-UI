import { ChevronLeft, ChevronRight, Eye, LoaderCircle, Search, Trash2, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { RecordDialog } from '../components/history/RecordDialog'
import { SOURCE_LABELS } from '../components/history/labels'
import {
  ApiError,
  clearHistory,
  deleteHistoryRecord,
  getHistory,
  getHistoryStats,
  type HistoryFilters,
} from '../services/api'
import type { HistoryPage as Page, HistoryStats } from '../types/api'
import { formatPercent } from '../utils/format'

const PAGE_SIZE = 20

export function HistoryPage() {
  const [prediction, setPrediction] = useState<HistoryFilters['prediction']>()
  const [source, setSource] = useState<HistoryFilters['source']>()
  const [patient, setPatient] = useState<string>()
  const [patientInput, setPatientInput] = useState('')
  const [offset, setOffset] = useState(0)
  const [page, setPage] = useState<Page | null>(null)
  const [stats, setStats] = useState<HistoryStats | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [openId, setOpenId] = useState<number | null>(null)

  // Changing this number asks the effect below to load the data again
  const [reloadKey, setReloadKey] = useState(0)
  const reload = () => setReloadKey((key) => key + 1)

  // Load again whenever a filter, the page or reloadKey changes
  useEffect(() => {
    let active = true // false if the user changed something before the answer arrived
    Promise.all([
      getHistory({ prediction, source, patient, limit: PAGE_SIZE, offset }),
      getHistoryStats(),
    ]).then(
      ([nextPage, nextStats]) => {
        if (!active) return
        setPage(nextPage)
        setStats(nextStats)
        setError(null)
      },
      (e) => {
        if (active) setError(e instanceof ApiError ? e.message : 'The history could not be loaded.')
      },
    )
    return () => {
      active = false
    }
  }, [prediction, source, patient, offset, reloadKey])

  function changeFilter(update: () => void) {
    update()
    setOffset(0) // a new filter starts again from the first page
  }

  async function remove(id: number) {
    if (!window.confirm(`Delete prediction #${id}? This cannot be undone.`)) return
    try {
      await deleteHistoryRecord(id)
      // If it was the last row of a page, go back one page
      if (page?.items.length === 1 && offset > 0) setOffset(offset - PAGE_SIZE)
      else reload()
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'The prediction could not be deleted.')
    }
  }

  async function removeAll() {
    if (!window.confirm('Delete every saved prediction? This cannot be undone.')) return
    try {
      await clearHistory()
      setOffset(0)
      reload()
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'The history could not be cleared.')
    }
  }

  const lastShown = page ? Math.min(offset + PAGE_SIZE, page.total) : 0

  return (
    <div className="space-y-6 px-4 py-7 sm:px-6 lg:pl-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Prediction History</h1>
          <p className="mt-1 text-muted">Every prediction made in BreastCare, newest first.</p>
        </div>
        {stats && stats.total > 0 && (
          <button
            type="button"
            onClick={removeAll}
            className="flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-medium text-malignant hover:bg-rose-50 dark:hover:bg-rose-950/40"
          >
            <Trash2 size={16} aria-hidden="true" />
            Clear history
          </button>
        )}
      </div>

      {stats && (
        <dl className="grid grid-cols-3 gap-3 sm:max-w-xl">
          {[
            ['Total', stats.total, 'text-ink'],
            ['Benign', stats.benign, 'text-benign'],
            ['Malignant', stats.malignant, 'text-malignant'],
          ].map(([label, value, color]) => (
            <div key={label} className="rounded-xl border border-line/60 bg-surface p-4 shadow-sm">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className={`text-2xl font-bold ${color}`}>{value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="flex flex-wrap gap-3">
        <Select
          label="Result"
          value={prediction ?? ''}
          options={[
            ['', 'All results'],
            ['Benign', 'Benign'],
            ['Malignant', 'Malignant'],
          ]}
          onChange={(v) => changeFilter(() => setPrediction((v || undefined) as typeof prediction))}
        />
        <Select
          label="Input method"
          value={source ?? ''}
          options={[['', 'All methods'], ...Object.entries(SOURCE_LABELS)]}
          onChange={(v) => changeFilter(() => setSource((v || undefined) as typeof source))}
        />
        <form
          role="search"
          className="flex items-end gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            changeFilter(() => setPatient(patientInput.trim() || undefined))
          }}
        >
          <label className="text-sm">
            <span className="mb-1 block text-muted">Patient ID</span>
            <input
              value={patientInput}
              onChange={(e) => setPatientInput(e.target.value)}
              maxLength={64}
              placeholder="e.g. BC-2026-004"
              className="h-10 w-48 rounded-lg border border-line bg-surface px-3"
            />
          </label>
          <button
            type="submit"
            aria-label="Search patient ID"
            className="grid size-10 place-items-center rounded-lg bg-nav-active text-white hover:brightness-110"
          >
            <Search size={18} aria-hidden="true" />
          </button>
          {patient && (
            <button
              type="button"
              aria-label="Clear patient search"
              onClick={() => {
                setPatientInput('')
                changeFilter(() => setPatient(undefined))
              }}
              className="grid size-10 place-items-center rounded-lg border border-line hover:bg-canvas"
            >
              <X size={18} aria-hidden="true" />
            </button>
          )}
        </form>
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-rose-50 p-4 text-malignant dark:bg-rose-950/40">
          {error}
        </p>
      )}

      {!page && !error && (
        <p className="flex items-center gap-2 text-muted">
          <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
          Loading the history…
        </p>
      )}

      {page && page.total === 0 && (
        <div className="rounded-xl border border-dashed border-line p-10 text-center">
          <p className="font-semibold">No predictions found</p>
          <p className="mt-1 text-sm text-muted">
            {prediction || source || patient
              ? 'Try other filters, or '
              : 'Predictions appear here once you '}
            <Link
              to="/predict"
              className="font-medium text-nav-active underline dark:text-indigo-300"
            >
              make a prediction
            </Link>
            .
          </p>
        </div>
      )}

      {page && page.total > 0 && (
        <div className="overflow-hidden rounded-xl border border-line/60 bg-surface shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Saved predictions</caption>
              <thead className="bg-canvas text-muted">
                <tr>
                  <th className="px-4 py-3 font-medium">#</th>
                  <th className="px-4 py-3 font-medium">Patient ID</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Method</th>
                  <th className="px-4 py-3 font-medium">Result</th>
                  <th className="px-4 py-3 font-medium">Confidence</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {page.items.map((item) => (
                  <tr key={item.id} className="border-t border-line/50">
                    <td className="px-4 py-3 text-muted tabular-nums">{item.id}</td>
                    <td className="px-4 py-3 font-medium whitespace-nowrap">
                      {item.patient_id ?? <span className="text-muted">-</span>}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {new Date(item.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">{SOURCE_LABELS[item.source]}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          item.prediction === 'Benign'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        }`}
                      >
                        {item.prediction}
                      </span>
                    </td>
                    <td className="px-4 py-3 tabular-nums">{formatPercent(item.confidence)}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => setOpenId(item.id)}
                          aria-label={`View prediction ${item.id}`}
                          title="View"
                          className="rounded-lg p-2 text-muted hover:bg-canvas hover:text-ink"
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          type="button"
                          onClick={() => remove(item.id)}
                          aria-label={`Delete prediction ${item.id}`}
                          title="Delete"
                          className="rounded-lg p-2 text-muted hover:bg-rose-50 hover:text-malignant dark:hover:bg-rose-950/40"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-line/50 px-4 py-3 text-sm">
            <span className="text-muted">
              {offset + 1}–{lastShown} of {page.total}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={offset === 0}
                onClick={() => setOffset(offset - PAGE_SIZE)}
                aria-label="Previous page"
                className="rounded-lg border border-line p-1.5 hover:bg-canvas disabled:opacity-40"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                disabled={lastShown >= page.total}
                onClick={() => setOffset(offset + PAGE_SIZE)}
                aria-label="Next page"
                className="rounded-lg border border-line p-1.5 hover:bg-canvas disabled:opacity-40"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* The key makes a fresh dialog for each record */}
      {openId !== null && <RecordDialog key={openId} id={openId} onClose={() => setOpenId(null)} />}
    </div>
  )
}

interface SelectProps {
  label: string
  value: string
  options: [string, string][]
  onChange: (value: string) => void
}

function Select({ label, value, options, onChange }: SelectProps) {
  return (
    <label className="text-sm">
      <span className="mb-1 block text-muted">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 rounded-lg border border-line bg-surface px-3"
      >
        {options.map(([optionValue, optionLabel]) => (
          <option key={optionValue} value={optionValue}>
            {optionLabel}
          </option>
        ))}
      </select>
    </label>
  )
}
