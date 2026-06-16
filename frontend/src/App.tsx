import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { DashboardLayout } from './components/DashboardLayout'
import { RequestListPage } from './pages/RequestListPage'
import { RequestCreatePage } from './pages/RequestCreatePage'
import { RequestEditPage } from './pages/RequestEditPage'
import { ToastContainer } from './components/Toast'

function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<RequestListPage />} />
          <Route path="/create" element={<RequestCreatePage />} />
          <Route path="/edit/:id" element={<RequestEditPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
