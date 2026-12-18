import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { AppLayout } from './components/layout/AppLayout'
import { HistoryPage } from './pages/HistoryPage'
import { HomePage } from './pages/HomePage'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { PredictPage } from './pages/PredictPage'

const InsightsPage = lazy(() =>
  import('./pages/InsightsPage').then((module) => ({ default: module.InsightsPage })),
)

export function App() {
  return (
    <Routes>
      {/* Every page inside this Route gets the sidebar and top bar */}
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="predict" element={<PredictPage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route
          path="insights"
          element={
            <Suspense fallback={<p className="p-10 text-muted">Loading…</p>}>
              <InsightsPage />
            </Suspense>
          }
        />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<PlaceholderPage title="Page not found" />} />
      </Route>
    </Routes>
  )
}
