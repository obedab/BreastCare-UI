import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { RequireAuth } from './auth/RequireAuth'
import { AboutPage } from './pages/AboutPage'
import { AuthPage } from './pages/AuthPage'
import { ContactPage } from './pages/ContactPage'
import { AppLayout } from './components/layout/AppLayout'
import { HistoryPage } from './pages/HistoryPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PredictPage } from './pages/PredictPage'

const InsightsPage = lazy(() =>
  import('./pages/InsightsPage').then((module) => ({ default: module.InsightsPage })),
)

export function App() {
  return (
    <Routes>
      <Route path="login" element={<AuthPage />} />

      {/* Signed-in users only. Every page inside gets the sidebar and top bar */}
      <Route element={<RequireAuth />}>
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
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  )
}
