import { useState } from 'react'
import { Play, Square, Code, Terminal, CheckCircle, XCircle, Loader, FileCode } from 'lucide-react'

export default function ScriptExecutor() {
  const [scripts] = useState([
    {
      id: 1,
      name: 'procesar_csv.py',
      description: 'Procesa archivos CSV con limpieza y validación de datos',
      category: 'Procesamiento',
      lastRun: null,
      status: 'ready'
    },
    {
      id: 2,
      name: 'api_client.py',
      description: 'Cliente HTTP con retry logic y rate limiting',
      category: 'API',
      lastRun: null,
      status: 'ready'
    }
  ])

  const [selectedScript, setSelectedScript] = useState(null)
  const [executing, setExecuting] = useState(false)
  const [output, setOutput] = useState([])
  const [executionTime, setExecutionTime] = useState(0)

  const executeScript = async (script) => {
    setSelectedScript(script)
    setExecuting(true)
    setOutput([])
    setExecutionTime(0)

    const startTime = Date.now()
    const timer = setInterval(() => {
      setExecutionTime(((Date.now() - startTime) / 1000).toFixed(2))
    }, 100)

    const simulatedOutput = [
      { type: 'info', text: `[${new Date().toLocaleTimeString()}] Iniciando ejecución de ${script.name}...` },
      { type: 'info', text: `[${new Date().toLocaleTimeString()}] Cargando dependencias...` },
      { type: 'success', text: `[${new Date().toLocaleTimeString()}] Dependencias cargadas correctamente` },
      { type: 'info', text: `[${new Date().toLocaleTimeString()}] Procesando...` },
      { type: 'info', text: `[${new Date().toLocaleTimeString()}] Validando datos de entrada...` },
      { type: 'success', text: `[${new Date().toLocaleTimeString()}] Validación completada` },
      { type: 'info', text: `[${new Date().toLocaleTimeString()}] Ejecutando lógica principal...` },
      { type: 'success', text: `[${new Date().toLocaleTimeString()}] Procesamiento completado exitosamente` },
      { type: 'success', text: `[${new Date().toLocaleTimeString()}] ✓ Script ejecutado correctamente` },
    ]

    for (let i = 0; i < simulatedOutput.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 500))
      setOutput(prev => [...prev, simulatedOutput[i]])
    }

    clearInterval(timer)
    setExecuting(false)
  }

  const stopExecution = () => {
    setExecuting(false)
    setOutput(prev => [...prev, { 
      type: 'warning', 
      text: `[${new Date().toLocaleTimeString()}] ⚠ Ejecución detenida por el usuario` 
    }])
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-terminal-text glow-text">EJECUTOR DE SCRIPTS</h2>
          <p className="text-terminal-textDim mt-1">Capa de Ejecución - Scripts Python</p>
        </div>
        {executing && (
          <button
            onClick={stopExecution}
            className="flex items-center space-x-2 px-4 py-2 bg-terminal-error border border-terminal-error rounded-lg hover:bg-terminal-error/80 transition-all animate-pulse"
          >
            <Square className="w-4 h-4" />
            <span className="text-sm font-mono font-bold">DETENER</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-3">
          <div className="text-sm text-terminal-textDim font-mono mb-2">
            {scripts.length} script(s) disponible(s)
          </div>
          {scripts.map(script => (
            <div
              key={script.id}
              className={`terminal-window p-4 cursor-pointer transition-all ${
                selectedScript?.id === script.id
                  ? 'border-terminal-accent bg-terminal-bg'
                  : 'hover:border-terminal-accent'
              }`}
            >
              <div className="flex items-start space-x-3">
                <FileCode className="w-5 h-5 text-hacker-purple flex-shrink-0 mt-1" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-terminal-text font-bold text-sm truncate font-mono">
                    {script.name}
                  </h3>
                  <p className="text-xs text-terminal-textDim mt-1 line-clamp-2">
                    {script.description}
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs px-2 py-1 bg-terminal-bg rounded text-hacker-orange border border-hacker-orange/30">
                      {script.category}
                    </span>
                    <button
                      onClick={() => executeScript(script)}
                      disabled={executing}
                      className="flex items-center space-x-1 px-3 py-1 bg-terminal-accent text-terminal-bg rounded hover:bg-terminal-accent/80 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Play className="w-3 h-3" />
                      <span className="text-xs font-mono font-bold">RUN</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-2">
          <div className="terminal-window h-full">
            <div className="terminal-header">
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-4 h-4 text-terminal-accent" />
                  <span className="text-sm font-mono font-bold text-terminal-text">
                    {selectedScript ? selectedScript.name : 'CONSOLA DE EJECUCIÓN'}
                  </span>
                </div>
                {executing && (
                  <div className="flex items-center space-x-3">
                    <Loader className="w-4 h-4 text-terminal-accent animate-spin" />
                    <span className="text-xs font-mono text-terminal-accent">
                      {executionTime}s
                    </span>
                  </div>
                )}
              </div>
            </div>
            <div className="terminal-content bg-terminal-bg min-h-[500px] max-h-[500px] overflow-y-auto font-mono text-sm">
              {output.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-terminal-textDim">
                  <Code className="w-16 h-16 mb-4 opacity-50" />
                  <p>Selecciona un script y presiona RUN para ejecutar</p>
                </div>
              ) : (
                <div className="space-y-1">
                  {output.map((line, idx) => (
                    <div
                      key={idx}
                      className={`flex items-start space-x-2 ${
                        line.type === 'success' ? 'text-terminal-success' :
                        line.type === 'error' ? 'text-terminal-error' :
                        line.type === 'warning' ? 'text-terminal-warning' :
                        'text-terminal-text'
                      }`}
                    >
                      {line.type === 'success' && <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />}
                      {line.type === 'error' && <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />}
                      {line.type === 'info' && <span className="text-terminal-accent">›</span>}
                      {line.type === 'warning' && <span className="text-terminal-warning">⚠</span>}
                      <span>{line.text}</span>
                    </div>
                  ))}
                  {executing && (
                    <div className="flex items-center space-x-2 text-terminal-accent animate-pulse">
                      <Loader className="w-4 h-4 animate-spin" />
                      <span>Ejecutando...</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {selectedScript && !executing && output.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-4">
              <div className="terminal-window p-4">
                <div className="text-xs text-terminal-textDim mb-1">TIEMPO DE EJECUCIÓN</div>
                <div className="text-2xl font-bold text-hacker-cyan">{executionTime}s</div>
              </div>
              <div className="terminal-window p-4">
                <div className="text-xs text-terminal-textDim mb-1">LÍNEAS DE OUTPUT</div>
                <div className="text-2xl font-bold text-hacker-purple">{output.length}</div>
              </div>
              <div className="terminal-window p-4">
                <div className="text-xs text-terminal-textDim mb-1">ESTADO</div>
                <div className="text-2xl font-bold text-terminal-success">SUCCESS</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
