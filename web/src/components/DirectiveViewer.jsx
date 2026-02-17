import { useState, useEffect } from 'react'
import { FileText, Search, Eye, Download, RefreshCw } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

export default function DirectiveViewer() {
  const [directives, setDirectives] = useState([
    {
      id: 1,
      name: 'ejemplo_procesamiento_datos.md',
      title: 'Procesamiento de Datos',
      description: 'Procesar archivos CSV, limpiar datos y generar reportes',
      lastModified: '2026-01-15',
      category: 'Datos'
    },
    {
      id: 2,
      name: 'ejemplo_api_request.md',
      title: 'Consulta a API Externa',
      description: 'Realizar consultas HTTP con manejo de errores y rate limits',
      lastModified: '2026-01-15',
      category: 'API'
    }
  ])
  
  const [selectedDirective, setSelectedDirective] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [markdownContent, setMarkdownContent] = useState('')

  const filteredDirectives = directives.filter(d =>
    d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const loadDirectiveContent = async (directive) => {
    setSelectedDirective(directive)
    const sampleContent = `# Directiva: ${directive.title}

## Objetivo
${directive.description}

## Entradas
- Archivo de entrada en \`.tmp/\`
- Parámetros de configuración

## Herramientas/Scripts a Usar
- \`ejecucion/script_principal.py\` - Script de procesamiento
- \`ejecucion/validador.py\` - Validación de datos

## Proceso
1. Validar entradas
2. Procesar datos
3. Generar salidas
4. Verificar resultados

## Salidas
- Archivo procesado en \`.tmp/\`
- Reporte de resultados
- Entregable final (Google Sheet, etc.)

## Casos Límite y Consideraciones
- **Error de entrada**: Validar formato antes de procesar
- **Timeout**: Configurar límites de tiempo apropiados
- **Memoria**: Procesar en chunks para archivos grandes

## Tiempo Estimado
- Archivos pequeños: 5-10 segundos
- Archivos grandes: 2-5 minutos

## Notas de Aprendizaje
_Esta sección se actualiza conforme se descubren nuevos casos límite_`
    
    setMarkdownContent(sampleContent)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-terminal-text glow-text">DIRECTIVAS</h2>
          <p className="text-terminal-textDim mt-1">Procedimientos Operativos Estándar (POEs)</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-terminal-surface border border-terminal-accent rounded-lg hover:bg-terminal-accent hover:text-terminal-bg transition-all">
          <RefreshCw className="w-4 h-4" />
          <span className="text-sm font-mono font-bold">RECARGAR</span>
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-terminal-textDim" />
        <input
          type="text"
          placeholder="Buscar directivas..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-terminal-surface border border-terminal-border rounded-lg text-terminal-text placeholder-terminal-textDim focus:border-terminal-accent focus:outline-none font-mono"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-3">
          <div className="text-sm text-terminal-textDim font-mono mb-2">
            {filteredDirectives.length} directiva(s) encontrada(s)
          </div>
          {filteredDirectives.map(directive => (
            <div
              key={directive.id}
              onClick={() => loadDirectiveContent(directive)}
              className={`terminal-window p-4 cursor-pointer transition-all ${
                selectedDirective?.id === directive.id
                  ? 'border-terminal-accent bg-terminal-bg'
                  : 'hover:border-terminal-accent'
              }`}
            >
              <div className="flex items-start space-x-3">
                <FileText className="w-5 h-5 text-hacker-cyan flex-shrink-0 mt-1" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-terminal-text font-bold text-sm truncate">
                    {directive.title}
                  </h3>
                  <p className="text-xs text-terminal-textDim mt-1 line-clamp-2">
                    {directive.description}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs px-2 py-1 bg-terminal-bg rounded text-hacker-cyan border border-hacker-cyan/30">
                      {directive.category}
                    </span>
                    <span className="text-xs text-terminal-textDim font-mono">
                      {directive.lastModified}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-2">
          {selectedDirective ? (
            <div className="terminal-window h-full">
              <div className="terminal-header">
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center space-x-2">
                    <Eye className="w-4 h-4 text-terminal-accent" />
                    <span className="text-sm font-mono font-bold text-terminal-text">
                      {selectedDirective.name}
                    </span>
                  </div>
                  <button className="flex items-center space-x-1 px-3 py-1 bg-terminal-bg rounded hover:bg-terminal-accent hover:text-terminal-bg transition-all">
                    <Download className="w-3 h-3" />
                    <span className="text-xs font-mono">EXPORTAR</span>
                  </button>
                </div>
              </div>
              <div className="terminal-content max-h-[600px] overflow-y-auto">
                <div className="prose prose-invert prose-sm max-w-none">
                  <ReactMarkdown
                    components={{
                      h1: ({node, ...props}) => <h1 className="text-2xl font-bold text-terminal-text mb-4 glow-text" {...props} />,
                      h2: ({node, ...props}) => <h2 className="text-xl font-bold text-hacker-cyan mt-6 mb-3" {...props} />,
                      h3: ({node, ...props}) => <h3 className="text-lg font-bold text-hacker-purple mt-4 mb-2" {...props} />,
                      p: ({node, ...props}) => <p className="text-terminal-textDim mb-3 leading-relaxed" {...props} />,
                      ul: ({node, ...props}) => <ul className="list-disc list-inside text-terminal-textDim space-y-1 mb-3" {...props} />,
                      li: ({node, ...props}) => <li className="ml-4" {...props} />,
                      code: ({node, inline, ...props}) => 
                        inline 
                          ? <code className="px-2 py-1 bg-terminal-bg text-hacker-orange rounded font-mono text-sm" {...props} />
                          : <code className="block p-4 bg-terminal-bg text-terminal-text rounded font-mono text-sm overflow-x-auto" {...props} />,
                      strong: ({node, ...props}) => <strong className="text-terminal-text font-bold" {...props} />,
                    }}
                  >
                    {markdownContent}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          ) : (
            <div className="terminal-window h-full flex items-center justify-center">
              <div className="text-center">
                <FileText className="w-16 h-16 text-terminal-textDim mx-auto mb-4 opacity-50" />
                <p className="text-terminal-textDim font-mono">
                  Selecciona una directiva para ver su contenido
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
