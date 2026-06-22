import { useEffect } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { Shell } from './components/layout/Shell'
import { DashboardPage } from './pages/DashboardPage'
import { StudyPage } from './pages/StudyPage'
import { WordDetailPage } from './pages/WordDetailPage'
import { ToolsPage } from './pages/ToolsPage'
import { PomodoroPage } from './pages/PomodoroPage'
import { MethodsPage } from './pages/MethodsPage'
import { SettingsPage } from './pages/SettingsPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { useVocabStore } from './store/useVocabStore'
import { useTheme } from './hooks/use-theme'

function AppContent() {
  const store = useVocabStore()
  useTheme(store.settings.theme)

  useEffect(() => {
    if (!store.initialized) {
      store.initialize()
    }
  }, [store])

  return (
    <Shell>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/study" element={<StudyPage />} />
        <Route path="/word/:id" element={<WordDetailPage />} />
        <Route path="/tools" element={<ToolsPage />} />
        <Route path="/pomodoro" element={<PomodoroPage />} />
        <Route path="/methods" element={<MethodsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Shell>
  )
}

function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  )
}

export default App
