import { Routes, Route } from 'react-router-dom'
import { Sidebar } from './components/Sidebar'
import { Overview } from './pages/Overview'
import { Colors } from './pages/Colors'
import { Typography } from './pages/Typography'
import { Spacing } from './pages/Spacing'
import { Shadows } from './pages/Shadows'
import { Components } from './pages/Components'
import { Animations } from './pages/Animations'

export function App() {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/colors" element={<Colors />} />
          <Route path="/typography" element={<Typography />} />
          <Route path="/spacing" element={<Spacing />} />
          <Route path="/shadows" element={<Shadows />} />
          <Route path="/components" element={<Components />} />
          <Route path="/animations" element={<Animations />} />
        </Routes>
      </main>
    </div>
  )
}
