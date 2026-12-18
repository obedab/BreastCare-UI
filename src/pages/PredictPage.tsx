import { PredictionPanel } from '../components/prediction/PredictionPanel'

export function PredictPage() {
  return (
    <div className="space-y-6 px-4 py-7 sm:px-6 lg:pl-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Predict</h1>
        <p className="mt-1 text-muted">
          Check one patient with Quick Input or Advanced, or many patients at once with a CSV file.
        </p>
      </div>
      <PredictionPanel />
    </div>
  )
}
