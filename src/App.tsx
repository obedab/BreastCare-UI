import { Route, Routes } from 'react-router'
import { AppLayout } from './components/layout/AppLayout'
import { HomePage } from './pages/HomePage'
import { PredictPage } from './pages/PredictPage'
import { PlaceholderPage } from './pages/PlaceholderPage'

export function App() {
  return (
    <Routes>
      {/* Every page inside this Route gets the sidebar and top bar */}
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="predict" element={<PredictPage />} />
        <Route path="history" element={<PlaceholderPage title="History" />} />
        <Route path="about" element={<PlaceholderPage title="About" />} />
        <Route path="insights" element={<PlaceholderPage title="Insights" />} />
        <Route path="contact" element={<PlaceholderPage title="Contact" />} />
        <Route path="*" element={<PlaceholderPage title="Page not found" />} />
      </Route>
    </Routes>
  )
}
