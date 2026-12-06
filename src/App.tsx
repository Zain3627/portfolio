import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/Home'
import ResearchPage from './pages/Research'
import ProjectsPage from './pages/Projects'
import ProjectDetailPage from './pages/ProjectDetail'
import ExperiencePage from './pages/Experience'
import HonorsPage from './pages/Honors'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/research" element={<ResearchPage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/projects/:slug" element={<ProjectDetailPage />} />
      <Route path="/experience" element={<ExperiencePage />} />
      <Route path="/honors" element={<HonorsPage />} />

      {/* Old addresses, kept so existing links still work */}
      <Route path="/about" element={<Navigate to="/" replace />} />
      <Route path="/contact" element={<Navigate to="/#contact" replace />} />
      <Route path="/volunteering" element={<Navigate to="/experience#extracurricular" replace />} />
      <Route path="/contributions" element={<Navigate to="/experience#extracurricular" replace />} />
      <Route path="/certificates" element={<Navigate to="/honors" replace />} />
      <Route path="/chat" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
