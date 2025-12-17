import { BrowserRouter, Routes, Route } from 'react-router-dom'
import StudentDashboard from './pages/StudentDashboard'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}
