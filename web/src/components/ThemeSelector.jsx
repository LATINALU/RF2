import { useState, useEffect } from 'react'
import { Palette, Check } from 'lucide-react'

const themes = [
  {
    id: 'hacker',
    name: 'Hacker Terminal',
    description: 'Verde fosforescente clásico',
    colors: { primary: '#00FF00', bg: '#000000', text: '#00FF00' }
  },
  {
    id: 'cyborg',
    name: 'Cyborg',
    description: 'Cian industrial futurista',
    colors: { primary: '#00ffff', bg: '#0a0a0a', text: '#00ffff' }
  },
  {
    id: 'executive',
    name: 'Executive Hacker',
    description: 'Oro y negro elegante',
    colors: { primary: '#D4AF37', bg: '#1C1C1C', text: '#E8E8E8' }
  },
  {
    id: 'corporate',
    name: 'Corporate',
    description: 'Azul profesional corporativo',
    colors: { primary: '#1e40af', bg: '#ffffff', text: '#1e293b' }
  },
  {
    id: 'gamer',
    name: 'Gamer',
    description: 'Neón verde y magenta',
    colors: { primary: '#00ff00', bg: '#000000', text: '#ffffff' }
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Blanco y negro minimalista',
    colors: { primary: '#000000', bg: '#ffffff', text: '#000000' }
  },
  {
    id: 'feminine',
    name: 'Feminine',
    description: 'Rosa y lavanda suave',
    colors: { primary: '#ffafcc', bg: '#fef7f0', text: '#4a4a4a' }
  },
  {
    id: 'criminalist',
    name: 'Criminalist',
    description: 'Marrón papel manila',
    colors: { primary: '#8B4513', bg: '#F5E6D3', text: '#2F4F4F' }
  },
  {
    id: 'anime',
    name: 'Anime',
    description: 'Rosa intenso y turquesa',
    colors: { primary: '#FF1493', bg: '#FFFFFF', text: '#000000' }
  },
  {
    id: 'architect',
    name: 'Architect',
    description: 'Azul blueprint técnico',
    colors: { primary: '#0055BB', bg: '#FFFFFF', text: '#0055BB' }
  }
]

export default function ThemeSelector() {
  const [currentTheme, setCurrentTheme] = useState('hacker')
  const [isOpen, setIsOpen] = useState(false)

  // Cargar tema guardado al iniciar
  useEffect(() => {
    const savedTheme = localStorage.getItem('selected-theme')
    if (savedTheme) {
      setCurrentTheme(savedTheme)
      document.documentElement.setAttribute('data-theme', savedTheme)
    }
  }, [])

  const applyTheme = (theme) => {
    setCurrentTheme(theme.id)
    
    // Aplicar tema usando data-theme attribute
    document.documentElement.setAttribute('data-theme', theme.id)
    
    // Guardar preferencia en localStorage
    localStorage.setItem('selected-theme', theme.id)
    
    setIsOpen(false)
  }

  const currentThemeData = themes.find(t => t.id === currentTheme)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-terminal-surface border border-terminal-border rounded-lg hover:border-terminal-accent transition-all"
      >
        <Palette className="w-4 h-4 text-terminal-accent" />
        <span className="text-sm font-mono text-terminal-text">{currentThemeData?.name}</span>
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-80 terminal-window p-4 z-50 max-h-96 overflow-y-auto">
          <h3 className="text-terminal-accent font-bold mb-3 text-sm">SELECCIONAR TEMA</h3>
          <div className="space-y-2">
            {themes.map(theme => (
              <button
                key={theme.id}
                onClick={() => applyTheme(theme)}
                className={`w-full text-left p-3 rounded border transition-all ${
                  currentTheme === theme.id
                    ? 'border-terminal-accent bg-terminal-bg'
                    : 'border-terminal-border hover:border-terminal-accent'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="text-sm font-bold text-terminal-text">{theme.name}</h4>
                      {currentTheme === theme.id && (
                        <Check className="w-4 h-4 text-terminal-accent" />
                      )}
                    </div>
                    <p className="text-xs text-terminal-textDim">{theme.description}</p>
                  </div>
                  <div className="flex space-x-1 ml-2">
                    <div
                      className="w-4 h-4 rounded border border-terminal-border"
                      style={{ backgroundColor: theme.colors.primary }}
                    />
                    <div
                      className="w-4 h-4 rounded border border-terminal-border"
                      style={{ backgroundColor: theme.colors.bg }}
                    />
                    <div
                      className="w-4 h-4 rounded border border-terminal-border"
                      style={{ backgroundColor: theme.colors.text }}
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
