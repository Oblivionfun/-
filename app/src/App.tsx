import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { Explore } from './pages/Explore'
import { Export } from './pages/Export'
import { Forbidden } from './pages/Forbidden'
import { Live } from './pages/Live'
import { Review } from './pages/Review'

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Live />} />
        <Route path="review" element={<Review />} />
        <Route path="explore" element={<Explore />} />
        <Route path="export" element={<Export />} />
        <Route path="system" element={<Forbidden />} />
        <Route path="settings" element={<Forbidden />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
