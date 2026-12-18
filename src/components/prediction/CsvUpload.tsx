import { Download, FileSpreadsheet, LoaderCircle, Search, Sparkles, Upload, X } from 'lucide-react'
import { useState, type DragEvent, type ReactNode } from 'react'
import { ApiError, predictBatch } from '../../services/api'
import type { BatchResult } from '../../types/api'
import { ADVANCED_GROUPS } from '../../utils/features'
import { formatPercent } from '../../utils/format'

const MAX_BYTES = 2_000_000 // the same limit as the API
const COLUMNS = ADVANCED_GROUPS.flatMap((group) => group.features)

interface Preview {
  headers: string[]
  rows: string[][]
  rowCount: number
}

/** Upload a CSV file with many patients, and see one prediction per row. */
export function CsvUpload({ tabs }: { tabs: ReactNode }) {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<Preview | null>(null)
  const [dragging, setDragging] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [batch, setBatch] = useState<BatchResult | null>(null)

  async function chooseFile(chosen: File | undefined) {
    setBatch(null)
    setError(null)
    if (!chosen) return
    if (!chosen.name.toLowerCase().endsWith('.csv')) {
      setError('Please choose a .csv file.')
      return
    }
    if (chosen.size > MAX_BYTES) {
      setError('The file is larger than 2 MB.')
      return
    }
    setFile(chosen)
    setPreview(readPreview(await chosen.text()))
  }

  function handleDrop(event: DragEvent) {
    event.preventDefault()
    setDragging(false)
    chooseFile(event.dataTransfer.files[0])
  }

  function removeFile() {
    setFile(null)
    setPreview(null)
    setBatch(null)
    setError(null)
  }

  async function handleSubmit() {
    if (!file) return
    setLoading(true)
    setError(null)
    setBatch(null)
    try {
      setBatch(await predictBatch(file))
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-w-0 space-y-5 xl:col-span-2">
      <div className="rounded-xl border border-line/60 bg-surface p-4 shadow-sm sm:p-5">
        <h2 className="flex items-center gap-4 text-[21px] font-semibold">
          <FileSpreadsheet
            size={28}
            className="text-nav-active dark:text-indigo-300"
            aria-hidden="true"
          />
          Upload Patient Measurements
        </h2>
        <p className="mt-1 text-muted">
          Check many patients at once with a CSV file: one row per patient, with a patient ID column
          (patient_id, case or MRN) and the 30 measurement columns. Use the hospital case or sample
          number, never the patient's name.
        </p>
        <div className="mt-4">{tabs}</div>

        <button
          type="button"
          onClick={downloadTemplate}
          className="mt-4 flex items-center gap-1.5 text-sm font-medium text-nav-active hover:underline dark:text-indigo-300"
        >
          <Download size={16} aria-hidden="true" />
          Download a sample file
        </button>

        {/* The whole area is a label, so clicking anywhere opens the file chooser */}
        <label
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`mt-4 flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed px-4 py-10 text-center transition-colors ${
            dragging ? 'border-tab bg-blue-50 dark:bg-blue-950/40' : 'border-line hover:bg-canvas'
          }`}
        >
          <Upload size={30} className="text-muted" aria-hidden="true" />
          <span className="font-medium">Drop your CSV file here, or click to choose it</span>
          <span className="text-sm text-muted">Up to 1,000 patients and 2 MB</span>
          <input
            type="file"
            accept=".csv,text/csv"
            className="sr-only"
            onChange={(e) => {
              chooseFile(e.target.files?.[0])
              e.target.value = '' // lets the same file be chosen again
            }}
          />
        </label>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-xl bg-rose-50 p-4 text-malignant dark:bg-rose-950/40"
          >
            {error}
          </p>
        )}

        {file && preview && (
          <div className="mt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-medium">
                {file.name} · {preview.rowCount} {preview.rowCount === 1 ? 'patient' : 'patients'}
              </p>
              <button
                type="button"
                onClick={removeFile}
                className="flex items-center gap-1 text-sm text-muted hover:text-ink"
              >
                <X size={16} aria-hidden="true" />
                Remove
              </button>
            </div>

            <PreviewTable preview={preview} />

            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="flex h-15 w-full items-center justify-center gap-2.5 rounded-xl bg-linear-to-r from-[#3d39d6] to-[#3e6bf7] text-[17px] font-medium text-white shadow-sm transition hover:brightness-110 disabled:opacity-70"
            >
              {loading ? (
                <LoaderCircle size={20} className="animate-spin" aria-hidden="true" />
              ) : (
                <Sparkles size={20} aria-hidden="true" />
              )}
              {loading ? 'Analyzing every patient…' : 'Predict All Patients'}
            </button>
          </div>
        )}
      </div>

      {batch && <BatchResults batch={batch} fileName={file?.name ?? 'patients.csv'} />}
    </div>
  )
}

/** The first rows of the file, to check that the right file was chosen. */
function PreviewTable({ preview }: { preview: Preview }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line/60">
      <table className="w-full text-left text-sm whitespace-nowrap">
        <caption className="sr-only">First rows of the file</caption>
        <thead className="bg-canvas text-muted">
          <tr>
            {preview.headers.map((header, i) => (
              <th key={i} className="px-3 py-2 font-medium">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {preview.rows.map((row, i) => (
            <tr key={i} className="border-t border-line/50">
              {preview.headers.map((_, j) => (
                <td key={j} className="px-3 py-2 tabular-nums">
                  {row[j]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {preview.rowCount > preview.rows.length && (
        <p className="border-t border-line/50 px-3 py-2 text-xs text-muted">
          Showing the first {preview.rows.length} of {preview.rowCount} rows.
        </p>
      )}
    </div>
  )
}

function BatchResults({ batch, fileName }: { batch: BatchResult; fileName: string }) {
  const [query, setQuery] = useState('')
  const [only, setOnly] = useState<'' | 'Benign' | 'Malignant'>('')
  const hasIds = batch.results.some((r) => r.patient_id)
  const search = query.trim().toLowerCase()
  const shown = batch.results.filter(
    (r) =>
      (!only || r.prediction === only) &&
      (!search || patientLabel(r).toLowerCase().includes(search)),
  )
  const stats = [
    { label: 'Patients', value: batch.total, color: 'text-ink' },
    { label: 'Benign', value: batch.benign, color: 'text-benign' },
    { label: 'Malignant', value: batch.malignant, color: 'text-malignant' },
    { label: 'Rows with problems', value: batch.errors.length, color: 'text-amber-600' },
  ]

  return (
    <section
      aria-live="polite"
      className="space-y-5 rounded-xl border border-line/60 bg-surface p-4 shadow-sm sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[21px] font-semibold">Results</h2>
        <button
          type="button"
          onClick={() => downloadResults(batch, fileName)}
          className="flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-medium hover:bg-canvas"
        >
          <Download size={16} aria-hidden="true" />
          Download results
        </button>
      </div>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(({ label, value, color }) => (
          <div key={label} className="rounded-xl bg-canvas p-4">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className={`text-2xl font-bold ${color}`}>{value}</dd>
          </div>
        ))}
      </dl>

      {batch.errors.length > 0 && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
          <p className="font-medium">These rows were skipped. Fix them and upload again:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {batch.errors.map((e) => (
              <li key={e.row}>
                <strong>{patientLabel(e)}</strong>
                {e.patient_id && ` (row ${e.row})`}: {e.problems.join('; ')}
              </li>
            ))}
          </ul>
        </div>
      )}

      {!hasIds && (
        <p className="text-sm text-muted">
          This file has no patient ID column, so patients are shown by their row number.
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <label className="relative min-w-0 flex-1 basis-56 sm:max-w-xs">
          <span className="sr-only">Find a patient</span>
          <Search
            size={16}
            className="absolute top-1/2 left-3 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={hasIds ? 'Find a patient ID' : 'Find a row number'}
            className="h-10 w-full rounded-lg border border-line bg-surface pr-3 pl-9 text-sm"
          />
        </label>
        <select
          aria-label="Show results"
          value={only}
          onChange={(e) => setOnly(e.target.value as typeof only)}
          className="h-10 rounded-lg border border-line bg-surface px-3 text-sm"
        >
          <option value="">All results</option>
          <option value="Benign">Benign only</option>
          <option value="Malignant">Malignant only</option>
        </select>
      </div>

      <div className="max-h-112 overflow-auto rounded-xl border border-line/60">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Prediction for each patient</caption>
          <thead className="sticky top-0 bg-canvas whitespace-nowrap text-muted">
            <tr>
              <th className="px-4 py-2 font-medium">Patient</th>
              <th className="px-4 py-2 font-medium">Prediction</th>
              <th className="px-4 py-2 font-medium">Confidence</th>
              {hasIds && <th className="px-4 py-2 font-medium">Row in file</th>}
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.row} className="border-t border-line/50">
                <td className="px-4 py-2 font-medium whitespace-nowrap">{patientLabel(r)}</td>
                <td className="px-4 py-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      r.prediction === 'Benign'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                    }`}
                  >
                    {r.prediction}
                  </span>
                </td>
                <td className="px-4 py-2 tabular-nums">{formatPercent(r.confidence)}</td>
                {hasIds && <td className="px-4 py-2 text-muted tabular-nums">{r.row}</td>}
              </tr>
            ))}
            {shown.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-muted">
                  No patient matches this search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="text-sm text-muted">{batch.disclaimer}</p>
    </section>
  )
}

/** The patient ID from the file, or the row number when the file has none. */
function patientLabel(r: { row: number; patient_id?: string | null }) {
  return r.patient_id ?? `Row ${r.row}`
}

/** Quote a value when it holds a comma, a quote or a line break. */
function csvCell(value: string) {
  return /[",\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value
}

/** Read the header and the first 5 rows. A simple split is enough for a preview. */
function readPreview(text: string): Preview {
  const lines = text
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .filter((line) => line.trim() !== '')
  const [header = '', ...rows] = lines
  return {
    headers: header.split(','),
    rows: rows.slice(0, 5).map((line) => line.split(',')),
    rowCount: rows.length,
  }
}

/** Make a file in the browser and download it, without the server. */
function saveFile(name: string, content: string) {
  const url = URL.createObjectURL(new Blob([content], { type: 'text/csv' }))
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  URL.revokeObjectURL(url)
}

function downloadTemplate() {
  const header = ['patient_id', ...COLUMNS.map((c) => c.name)].join(',')
  const example = ['BC-0001', ...COLUMNS.map((c) => c.example)].join(',')
  saveFile('breastcare_sample.csv', `${header}\n${example}\n`)
}

function downloadResults(batch: BatchResult, fileName: string) {
  const lines = ['patient_id,row,prediction,confidence,probability_malignant']
  for (const r of batch.results) {
    const cells = [
      csvCell(r.patient_id ?? ''),
      r.row,
      r.prediction,
      r.confidence.toFixed(4),
      r.probability_malignant.toFixed(4),
    ]
    lines.push(cells.join(','))
  }
  saveFile(fileName.replace(/\.csv$/i, '') + '_predictions.csv', lines.join('\n') + '\n')
}
