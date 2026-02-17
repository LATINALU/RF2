import { useState, useEffect } from 'react'
import { Activity, Zap, FileText, Code, TrendingUp, AlertCircle, CheckCircle, Clock } from 'lucide-react'

export default function Dashboard() {
  const [stats, setStats] = useState({
    directivas: 2,
    scripts: 2,
    ejecuciones: 0,
    ultimaEjecucion: null
  })

  const systemMetrics = [
    { label: 'DIRECTIVAS', value: stats.directivas, icon: FileText, color: 'text-hacker-cyan' },
    { label: 'SCRIPTS', value: stats.scripts, icon: Code, color: 'text-hacker-purple' },
    { label: 'EJECUCIONES', value: stats.ejecuciones, icon: Zap, color: 'text-hacker-orange' },
    { label: 'UPTIME', value: '99.9%', icon: TrendingUp, color: 'text-terminal-success' },
  ]

  const recentActivity = [
    { type: 'success', message: 'Sistema inicializado correctamente', time: '00:00:01' },
    { type: 'info', message: 'Directivas cargadas: 2 archivos', time: '00:00:02' },
    { type: 'info', message: 'Scripts disponibles: 2 archivos', time: '00:00:03' },
    { type: 'success', message: 'Sistema listo para operación', time: '00:00:04' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-terminal-text glow-text">DASHBOARD</h2>
          <p className="text-terminal-textDim mt-1">Sistema de Control Operacional</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-terminal-surface border border-terminal-accent rounded-lg">
          <Activity className="w-5 h-5 text-terminal-accent animate-pulse" />
          <span className="text-terminal-accent font-mono font-bold">SISTEMA ACTIVO</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {systemMetrics.map((metric, idx) => {
          const Icon = metric.icon
          return (
            <div key={idx} className="terminal-window p-6 hover:border-terminal-accent transition-all">
              <div className="flex items-center justify-between mb-4">
                <Icon className={`w-8 h-8 ${metric.color}`} />
                <span className="text-xs text-terminal-textDim font-mono">{metric.label}</span>
              </div>
              <div className={`text-4xl font-bold ${metric.color} glow-text`}>
                {metric.value}
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="terminal-window">
          <div className="terminal-header">
            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-terminal-accent" />
              <span className="text-sm font-mono font-bold text-terminal-text">ACTIVIDAD RECIENTE</span>
            </div>
          </div>
          <div className="terminal-content space-y-3 max-h-96 overflow-y-auto">
            {recentActivity.map((activity, idx) => (
              <div key={idx} className="flex items-start space-x-3 p-3 bg-terminal-bg rounded border border-terminal-border hover:border-terminal-accent transition-all">
                {activity.type === 'success' ? (
                  <CheckCircle className="w-5 h-5 text-terminal-success flex-shrink-0 mt-0.5" />
                ) : activity.type === 'error' ? (
                  <AlertCircle className="w-5 h-5 text-terminal-error flex-shrink-0 mt-0.5" />
                ) : (
                  <Clock className="w-5 h-5 text-terminal-accent flex-shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <p className="text-sm text-terminal-text">{activity.message}</p>
                  <p className="text-xs text-terminal-textDim mt-1 font-mono">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="terminal-window">
          <div className="terminal-header">
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-terminal-accent" />
              <span className="text-sm font-mono font-bold text-terminal-text">ARQUITECTURA DEL SISTEMA</span>
            </div>
          </div>
          <div className="terminal-content space-y-4">
            <div className="p-4 bg-terminal-bg rounded border-l-4 border-hacker-cyan">
              <h3 className="text-hacker-cyan font-bold mb-2 flex items-center space-x-2">
                <span className="text-lg">1</span>
                <span>CAPA DIRECTIVA</span>
              </h3>
              <p className="text-sm text-terminal-textDim">
                POEs en Markdown que definen objetivos, entradas, herramientas y salidas
              </p>
              <div className="mt-2 text-xs text-terminal-text font-mono">
                📁 directiva/ → {stats.directivas} archivos
              </div>
            </div>

            <div className="p-4 bg-terminal-bg rounded border-l-4 border-hacker-purple">
              <h3 className="text-hacker-purple font-bold mb-2 flex items-center space-x-2">
                <span className="text-lg">2</span>
                <span>CAPA ORQUESTACIÓN</span>
              </h3>
              <p className="text-sm text-terminal-textDim">
                Toma de decisiones, manejo de errores y coordinación de flujos
              </p>
              <div className="mt-2 text-xs text-terminal-text font-mono">
                🤖 Agente LLM activo
              </div>
            </div>

            <div className="p-4 bg-terminal-bg rounded border-l-4 border-hacker-orange">
              <h3 className="text-hacker-orange font-bold mb-2 flex items-center space-x-2">
                <span className="text-lg">3</span>
                <span>CAPA EJECUCIÓN</span>
              </h3>
              <p className="text-sm text-terminal-textDim">
                Scripts Python deterministas para procesamiento confiable
              </p>
              <div className="mt-2 text-xs text-terminal-text font-mono">
                📁 ejecucion/ → {stats.scripts} scripts
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="terminal-window">
        <div className="terminal-header">
          <div className="flex items-center space-x-2">
            <Code className="w-4 h-4 text-terminal-accent" />
            <span className="text-sm font-mono font-bold text-terminal-text">INICIO RÁPIDO</span>
          </div>
        </div>
        <div className="terminal-content">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-terminal-bg rounded border border-terminal-border hover:border-terminal-accent transition-all cursor-pointer">
              <FileText className="w-8 h-8 text-hacker-cyan mb-3" />
              <h4 className="text-terminal-text font-bold mb-2">Ver Directivas</h4>
              <p className="text-xs text-terminal-textDim">
                Explora los POEs disponibles en el sistema
              </p>
            </div>
            <div className="p-4 bg-terminal-bg rounded border border-terminal-border hover:border-terminal-accent transition-all cursor-pointer">
              <Zap className="w-8 h-8 text-hacker-orange mb-3" />
              <h4 className="text-terminal-text font-bold mb-2">Ejecutar Script</h4>
              <p className="text-xs text-terminal-textDim">
                Lanza scripts de la capa de ejecución
              </p>
            </div>
            <div className="p-4 bg-terminal-bg rounded border border-terminal-border hover:border-terminal-accent transition-all cursor-pointer">
              <Activity className="w-8 h-8 text-hacker-purple mb-3" />
              <h4 className="text-terminal-text font-bold mb-2">Terminal</h4>
              <p className="text-xs text-terminal-textDim">
                Accede a la consola del sistema
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
