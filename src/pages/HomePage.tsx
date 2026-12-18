import { HeroBanner } from '../components/dashboard/HeroBanner'
import { PredictionPanel } from '../components/prediction/PredictionPanel'

export function HomePage() {
  return (
    <>
      <HeroBanner />
      <div className="px-4 py-7 sm:px-6 lg:pl-10">
        <PredictionPanel />
      </div>
    </>
  )
}
