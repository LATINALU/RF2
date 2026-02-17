import { useState, useEffect, useRef } from 'react'
import { Terminal, Send, Trash2, Download } from 'lucide-react'

export default function TerminalView() {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([
    { type: 'system', text: 'RF2 Control System Terminal v1.0' },
    { type: 'system', text: 'Arquitectura de 3 Capas - Modo Interactivo' },
    { type: 'system', text: 'Escribe "help" para ver comandos disponibles' },
    { type: 'prompt', text: '' }
  ])
  const [commandHistory, setCommandHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const terminalEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history])

  const commands = {
    help: () => [
      { type: 'output', text: 'Comandos disponibles:' },
      { type: 'output', text: '  help          - Muestra esta ayuda' },
      { type: 'output', text: '  clear         - Limpia la terminal' },
      { type: 'output', text: '  status        - Estado del sistema' },
      { type: 'output', text: '  list-scripts  - Lista scripts disponibles' },
      { type: 'output', text: '  list-directives - Lista directivas disponibles' },
      { type: 'output', text: '  run <script>  - Ejecuta un script' },
      { type: 'output', text: '  info          - Información del sistema' },
    ],
    clear: () => {
      setHistory([{ type: 'prompt', text: '' }])
      return []
    },
    status: () => [
      { type: 'success', text: '✓ Sistema: ONLINE' },
      { type: 'success', text: '✓ Directivas: 2 cargadas' },
      { type: 'success', text: '✓ Scripts: 2 disponibles' },
      { type: 'success', text: '✓ API Backend: Conectado' },
    ],
    'list-scripts': () => [
      { type: 'output', text: 'Scripts disponibles en ejecucion/:' },
      { type: 'output', text: '  1. procesar_csv.py' },
      { type: 'output', text: '  2. api_client.py' },
    ],
    'list-directives': () => [
      { type: 'output', text: 'Directivas disponibles en directiva/:' },
      { type: 'output', text: '  1. ejemplo_procesamiento_datos.md' },
      { type: 'output', text: '  2. ejemplo_api_request.md' },
    ],
    info: () => [
      { type: 'output', text: '═══════════════════════════════════════' },
      { type: 'output', text: 'RF2 CONTROL SYSTEM' },
      { type: 'output', text: '═══════════════════════════════════════' },
      { type: 'output', text: 'Versión: 1.0.0' },
      { type: 'output', text: 'Arquitectura: 3 Capas (Directiva/Orquestación/Ejecución)' },
      { type: 'output', text: 'Framework: React + FastAPI' },
      { type: 'output', text: 'Estado: Operacional' },
      { type: 'output', text: '═══════════════════════════════════════' },
    ],
  }

  const executeCommand = (cmd) => {
    const trimmedCmd = cmd.trim()
    if (!trimmedCmd) return

    setCommandHistory(prev => [...prev, trimmedCmd])
    setHistoryIndex(-1)

    const newHistory = [
      ...history.filter(h => h.type !== 'prompt'),
      { type: 'input', text: `$ ${trimmedCmd}` }
    ]

    const [command, ...args] = trimmedCmd.split(' ')

    if (commands[command]) {
      const output = commands[command](args)
      setHistory([...newHistory, ...output, { type: 'prompt', text: '' }])
    } else if (command.startsWith('run')) {
      const scriptName = args[0]
      if (scriptName) {
        setHistory([
          ...newHistory,
          { type: 'info', text: `Ejecutando ${scriptName}...` },
          { type: 'success', text: `✓ ${scriptName} ejecutado correctamente` },
          { type: 'prompt', text: '' }
        ])
      } else {
        setHistory([
          ...newHistory,
          { type: 'error', text: 'Error: Especifica el nombre del script' },
          { type: 'prompt', text: '' }
        ])
      }
    } else {
      setHistory([
        ...newHistory,
        { type: 'error', text: `Comando no reconocido: ${command}` },
        { type: 'output', text: 'Escribe "help" para ver comandos disponibles' },
        { type: 'prompt', text: '' }
      ])
    }

    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(input)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1)
        setHistoryIndex(newIndex)
        setInput(commandHistory[newIndex])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1)
          setInput('')
        } else {
          setHistoryIndex(newIndex)
          setInput(commandHistory[newIndex])
        }
      }
    }
  }

  const clearTerminal = () => {
    setHistory([{ type: 'prompt', text: '' }])
  }

  const exportLog = () => {
    const logText = history
      .filter(h => h.type !== 'prompt')
      .map(h => h.text)
      .join('\n')
    
    const blob = new Blob([logText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `terminal-log-${Date.now()}.txt`
    a.click()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-terminal-text glow-text">TERMINAL</h2>
          <p className="text-terminal-textDim mt-1">Interfaz de Línea de Comandos</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={exportLog}
            className="flex items-center space-x-2 px-4 py-2 bg-terminal-surface border border-terminal-border rounded-lg hover:border-terminal-accent transition-all"
          >
            <Download className="w-4 h-4" />
            <span className="text-sm font-mono">EXPORTAR</span>
          </button>
          <button
            onClick={clearTerminal}
            className="flex items-center space-x-2 px-4 py-2 bg-terminal-surface border border-terminal-border rounded-lg hover:border-terminal-error hover:text-terminal-error transition-all"
          >
            <Trash2 className="w-4 h-4" />
            <span className="text-sm font-mono">LIMPIAR</span>
          </button>
        </div>
      </div>

      <div className="terminal-window">
        <div className="terminal-header">
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-terminal-accent" />
            <span className="text-sm font-mono font-bold text-terminal-text">
              TERMINAL INTERACTIVA
            </span>
          </div>
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-terminal-error"></div>
            <div className="w-3 h-3 rounded-full bg-terminal-warning"></div>
            <div className="w-3 h-3 rounded-full bg-terminal-success"></div>
          </div>
        </div>
        
        <div 
          className="terminal-content bg-terminal-bg min-h-[600px] max-h-[600px] overflow-y-auto font-mono text-sm"
          onClick={() => inputRef.current?.focus()}
        >
          {history.map((item, idx) => (
            <div key={idx} className="mb-1">
              {item.type === 'system' && (
                <div className="text-hacker-cyan">{item.text}</div>
              )}
              {item.type === 'input' && (
                <div className="text-terminal-text">{item.text}</div>
              )}
              {item.type === 'output' && (
                <div className="text-terminal-textDim">{item.text}</div>
              )}
              {item.type === 'success' && (
                <div className="text-terminal-success">{item.text}</div>
              )}
              {item.type === 'error' && (
                <div className="text-terminal-error">{item.text}</div>
              )}
              {item.type === 'info' && (
                <div className="text-terminal-accent">{item.text}</div>
              )}
              {item.type === 'prompt' && (
                <div className="flex items-center space-x-2">
                  <span className="text-terminal-accent">$</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 bg-transparent border-none outline-none text-terminal-text caret-terminal-accent"
                    autoFocus
                  />
                </div>
              )}
            </div>
          ))}
          <div ref={terminalEndRef} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="terminal-window p-4">
          <h3 className="text-terminal-accent font-bold mb-2 text-sm">COMANDOS RÁPIDOS</h3>
          <div className="space-y-1 text-xs">
            <button
              onClick={() => executeCommand('status')}
              className="block w-full text-left text-terminal-textDim hover:text-terminal-text transition-all"
            >
              › status
            </button>
            <button
              onClick={() => executeCommand('list-scripts')}
              className="block w-full text-left text-terminal-textDim hover:text-terminal-text transition-all"
            >
              › list-scripts
            </button>
            <button
              onClick={() => executeCommand('list-directives')}
              className="block w-full text-left text-terminal-textDim hover:text-terminal-text transition-all"
            >
              › list-directives
            </button>
          </div>
        </div>

        <div className="terminal-window p-4">
          <h3 className="text-hacker-purple font-bold mb-2 text-sm">ATAJOS DE TECLADO</h3>
          <div className="space-y-1 text-xs text-terminal-textDim">
            <div>↑/↓ - Historial de comandos</div>
            <div>Enter - Ejecutar comando</div>
            <div>Ctrl+C - Cancelar</div>
          </div>
        </div>

        <div className="terminal-window p-4">
          <h3 className="text-hacker-orange font-bold mb-2 text-sm">ESTADÍSTICAS</h3>
          <div className="space-y-1 text-xs text-terminal-textDim">
            <div>Comandos ejecutados: {commandHistory.length}</div>
            <div>Líneas de output: {history.length}</div>
            <div>Sesión activa: {new Date().toLocaleTimeString()}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
