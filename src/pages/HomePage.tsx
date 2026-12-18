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
          BreastCare is an educational prototype. Its predictions are experimental and are not a
          medical diagnosis.
        </p>
      </div>
    </>
  )
}
