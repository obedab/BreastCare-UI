import { HeroBanner } from '../components/dashboard/HeroBanner'
import { InfoCards } from '../components/dashboard/InfoCards'
import { PredictionPanel } from '../components/prediction/PredictionPanel'

export function HomePage() {
  return (
    <>
      <HeroBanner />
      <div className="space-y-7 px-4 py-7 sm:px-6 lg:pl-10">
        <PredictionPanel />
        <InfoCards />
        <p className="text-sm text-muted">
          This prediction is intended to support clinical decision-making and does not replace
          professional diagnosis. BreastCare is a research prototype that has not been clinically
          validated.
        </p>
      </div>
    </>
  )
}
