import { useState, useEffect } from 'react'
import { History, CheckCircle, XCircle, Clock, Eye, Download, RefreshCw } from 'lucide-react'
import axios from 'axios'

export default function ResultsHistory() {
  const [executions, setExecutions] = useState([])
  const [selectedExecution, setSelectedExecution] = useState(null)
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadExecutions()
  }, [])

  const loadExecutions = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/executions?limit=100')
      setExecutions(response.data.executions)
      setLoading(false)
    } catch (error) {
      console.error('Error loading executions:', error)
      setLoading(false)
    }
  }

  const loadResults = async (executionId) => {
    try {
      const response = await axios.get(`http://localhost:8000/api/executions/${executionId}/results`)
      setResults(response.data.results)
    } catch (error) {
      console.error('Error loading results:', error)
    }
  }

  const selectExecution = (execution) => {
    setSelectedExecution(execution)
    loadResults(execution.id)
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-terminal-success" />
      case 'error':
      case 'timeout':
        return <XCircle className="w-5 h-5 text-terminal-error" />
      case 'running':
        return <Clock className="w-5 h-5 text-terminal-accent animate-spin" />
      default:
        return <Clock className="w-5 h-5 text-terminal-textDim" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'success':
        return 'text-terminal-success border-terminal-success'
      case 'error':
      case 'timeout':
        return 'text-terminal-error border-terminal-error'
      case 'running':
        return 'text-terminal-accent border-terminal-accent'
      default:
        return 'text-terminal-textDim border-terminal-textDim'
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  const exportResults = () => {
    if (!selectedExecution) return
    
    const data = {
      execution: selectedExecution,
      results: results
    }
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `execution-${selectedExecution.id}-results.json`
    a.click()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-terminal-accent animate-pulse">Cargando historial...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-terminal-text glow-text">HISTORIAL DE RESULTADOS</h2>
          <p className="text-terminal-textDim mt-1">Memoria de Ejecuciones y Resultados</p>
        </div>
        <button
          onClick={loadExecutions}
          className="flex items-center space-x-2 px-4 py-2 bg-terminal-surface border border-terminal-accent rounded-lg hover:bg-terminal-accent hover:text-terminal-bg transition-all"
        >
          <RefreshCw className="w-4 h-4" />
          <span className="text-sm font-mono font-bold">RECARGAR</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-3 max-h-[600px] overflow-y-auto">
          <div className="text-sm text-terminal-textDim font-mono mb-2">
            {executions.length} ejecución(es) registrada(s)
          </div>
          {executions.map(execution => (
            <div
              key={execution.id}
              onClick={() => selectExecution(execution)}
              className={`terminal-window p-4 cursor-pointer transition-all ${
                selectedExecution?.id === execution.id
                  ? 'border-terminal-accent bg-terminal-bg'
                  : 'hover:border-terminal-accent'
              }`}
            >
              <div className="flex items-start space-x-3">
                {getStatusIcon(execution.status)}
                <div className="flex-1 min-w-0">
                  <h3 className="text-terminal-text font-bold text-sm truncate">
                    {execution.task_name}
                  </h3>
                  <p className="text-xs text-terminal-textDim mt-1">
                    {execution.category}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className={`text-xs px-2 py-1 rounded border ${getStatusColor(execution.status)}`}>
                      {execution.status.toUpperCase()}
                    </span>
                    <span className="text-xs text-terminal-textDim font-mono">
                      {formatDate(execution.started_at).split(' ')[1]}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-2">
          {selectedExecution ? (
            <div className="terminal-window h-full">
              <div className="terminal-header">
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center space-x-2">
                    <Eye className="w-4 h-4 text-terminal-accent" />
                    <span className="text-sm font-mono font-bold text-terminal-text">
                      EJECUCIÓN #{selectedExecution.id}
                    </span>
                  </div>
                  <button
                    onClick={exportResults}
                    className="flex items-center space-x-1 px-3 py-1 bg-terminal-bg rounded hover:bg-terminal-accent hover:text-terminal-bg transition-all"
                  >
                    <Download className="w-3 h-3" />
                    <span className="text-xs font-mono">EXPORTAR</span>
                  </button>
                </div>
              </div>
              <div className="terminal-content max-h-[500px] overflow-y-auto">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-terminal-bg rounded border border-terminal-border">
                      <div className="text-xs text-terminal-textDim mb-1">TAREA</div>
                      <div className="text-lg font-bold text-hacker-cyan">{selectedExecution.task_name}</div>
                    </div>
                    <div className="p-3 bg-terminal-bg rounded border border-terminal-border">
                      <div className="text-xs text-terminal-textDim mb-1">ESTADO</div>
                      <div className={`text-lg font-bold ${getStatusColor(selectedExecution.status).split(' ')[0]}`}>
                        {selectedExecution.status.toUpperCase()}
                      </div>
                    </div>
                    <div className="p-3 bg-terminal-bg rounded border border-terminal-border">
                      <div className="text-xs text-terminal-textDim mb-1">TIEMPO DE EJECUCIÓN</div>
                      <div className="text-lg font-bold text-hacker-purple">
                        {selectedExecution.execution_time ? `${selectedExecution.execution_time.toFixed(2)}s` : 'N/A'}
                      </div>
                    </div>
                    <div className="p-3 bg-terminal-bg rounded border border-terminal-border">
                      <div className="text-xs text-terminal-textDim mb-1">FECHA</div>
                      <div className="text-sm font-bold text-hacker-orange font-mono">
                        {formatDate(selectedExecution.started_at)}
                      </div>
                    </div>
                  </div>

                  {selectedExecution.output && (
                    <div>
                      <h3 className="text-terminal-accent font-bold mb-2 text-sm">OUTPUT</h3>
                      <div className="p-4 bg-terminal-bg rounded border border-terminal-border font-mono text-xs text-terminal-text whitespace-pre-wrap max-h-64 overflow-y-auto">
                        {selectedExecution.output}
                      </div>
                    </div>
                  )}

                  {selectedExecution.error && (
                    <div>
                      <h3 className="text-terminal-error font-bold mb-2 text-sm">ERROR</h3>
                      <div className="p-4 bg-terminal-bg rounded border border-terminal-error font-mono text-xs text-terminal-error whitespace-pre-wrap">
                        {selectedExecution.error}
                      </div>
                    </div>
                  )}

                  {results.length > 0 && (
                    <div>
                      <h3 className="text-terminal-accent font-bold mb-2 text-sm">RESULTADOS GUARDADOS</h3>
                      <div className="space-y-2">
                        {results.map(result => (
                          <div key={result.id} className="p-3 bg-terminal-bg rounded border border-terminal-border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs text-terminal-textDim">Tipo: {result.result_type}</span>
                              <span className="text-xs text-terminal-textDim font-mono">
                                {formatDate(result.created_at)}
                              </span>
                            </div>
                            {result.file_path && (
                              <div className="text-xs text-terminal-text font-mono">
                                📁 {result.file_path}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="terminal-window h-full flex items-center justify-center">
              <div className="text-center">
                <History className="w-16 h-16 text-terminal-textDim mx-auto mb-4 opacity-50" />
                <p className="text-terminal-textDim font-mono">
                  Selecciona una ejecución para ver sus detalles
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
