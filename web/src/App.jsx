import { useState, useEffect } from 'react'
import { Terminal, FileText, Play, Activity, Folder, Code, Zap, Library, History, MessageSquare } from 'lucide-react'
import Dashboard from './components/Dashboard'
import TerminalView from './components/TerminalView'
import DirectiveViewer from './components/DirectiveViewer'
import ScriptExecutor from './components/ScriptExecutor'
import FileExplorer from './components/FileExplorer'
import TaskLibrary from './components/TaskLibrary'
import ResultsHistory from './components/ResultsHistory'
import ChatInterface from './components/ChatInterface'
import ThemeSelector from './components/ThemeSelector'

function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [systemStatus, setSystemStatus] = useState('ONLINE')
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const views = [
    { id: 'dashboard', name: 'DASHBOARD', icon: Activity },
    { id: 'tasks', name: 'TAREAS', icon: Library },
    { id: 'chat', name: 'CHAT IA', icon: MessageSquare },
    { id: 'history', name: 'HISTORIAL', icon: History },
    { id: 'directives', name: 'DIRECTIVAS', icon: FileText },
    { id: 'executor', name: 'EJECUTOR', icon: Play },
    { id: 'terminal', name: 'TERMINAL', icon: Terminal },
    { id: 'files', name: 'ARCHIVOS', icon: Folder },
  ]

  return (
    <div className="min-h-screen bg-terminal-bg grid-bg relative overflow-hidden">
      <div className="scan-line"></div>
      
      <header className="border-b border-terminal-border bg-terminal-surface/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Zap className="w-8 h-8 text-terminal-accent animate-pulse" />
                <div>
                  <h1 className="text-2xl font-bold text-terminal-text glow-text tracking-wider">
                    RF2 CONTROL SYSTEM
                  </h1>
                  <p className="text-xs text-terminal-textDim">Arquitectura de 3 Capas v1.0</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <ThemeSelector />
              
              <div className="text-right">
                <div className="text-terminal-accent text-sm font-mono">
                  {currentTime.toLocaleTimeString()}
                </div>
                <div className="text-terminal-textDim text-xs">
                  {currentTime.toLocaleDateString()}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${
                  systemStatus === 'ONLINE' ? 'bg-terminal-success animate-pulse' : 'bg-terminal-error'
                }`}></div>
                <span className="text-sm text-terminal-text font-mono">{systemStatus}</span>
              </div>
            </div>
          </div>
          
          <nav className="flex space-x-1 mt-4">
            {views.map(view => {
              const Icon = view.icon
              return (
                <button
                  key={view.id}
                  onClick={() => setActiveView(view.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-t-lg transition-all ${
                    activeView === view.id
                      ? 'bg-terminal-bg text-terminal-text border-t-2 border-terminal-accent'
                      : 'bg-terminal-surface/30 text-terminal-textDim hover:bg-terminal-surface hover:text-terminal-text'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-mono font-semibold">{view.name}</span>
                </button>
              )
            })}
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-6 py-6">
        <div className="min-h-[calc(100vh-200px)]">
          {activeView === 'dashboard' && <Dashboard />}
          {activeView === 'tasks' && <TaskLibrary />}
          {activeView === 'chat' && <ChatInterface />}
          {activeView === 'history' && <ResultsHistory />}
          {activeView === 'directives' && <DirectiveViewer />}
          {activeView === 'executor' && <ScriptExecutor />}
          {activeView === 'terminal' && <TerminalView />}
          {activeView === 'files' && <FileExplorer />}
        </div>
      </main>

      <footer className="border-t border-terminal-border bg-terminal-surface/50 backdrop-blur-sm mt-8">
        <div className="container mx-auto px-6 py-3">
          <div className="flex items-center justify-between text-xs text-terminal-textDim font-mono">
            <div>© 2026 RF2 System | Arquitectura Agéntica de 3 Capas</div>
            <div className="flex items-center space-x-4">
              <span>CPU: 24%</span>
              <span>MEM: 1.2GB</span>
              <span>DISK: 45%</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
