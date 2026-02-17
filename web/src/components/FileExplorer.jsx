import { useState } from 'react'
import { Folder, File, FileText, FileCode, ChevronRight, ChevronDown, Eye } from 'lucide-react'

export default function FileExplorer() {
  const [expandedFolders, setExpandedFolders] = useState(['root', 'directiva', 'ejecucion'])
  const [selectedFile, setSelectedFile] = useState(null)

  const fileStructure = {
    name: 'RF2',
    type: 'folder',
    children: [
      {
        name: 'directiva',
        type: 'folder',
        children: [
          { name: 'ejemplo_procesamiento_datos.md', type: 'file', size: '2.1 KB', modified: '2026-01-15' },
          { name: 'ejemplo_api_request.md', type: 'file', size: '1.8 KB', modified: '2026-01-15' }
        ]
      },
      {
        name: 'ejecucion',
        type: 'folder',
        children: [
          { name: 'procesar_csv.py', type: 'file', size: '3.5 KB', modified: '2026-01-15' },
          { name: 'api_client.py', type: 'file', size: '4.2 KB', modified: '2026-01-15' },
          { name: 'requirements.txt', type: 'file', size: '0.2 KB', modified: '2026-01-15' }
        ]
      },
      {
        name: '.tmp',
        type: 'folder',
        children: []
      },
      { name: '.env', type: 'file', size: '0.5 KB', modified: '2026-01-15' },
      { name: '.gitignore', type: 'file', size: '0.3 KB', modified: '2026-01-15' },
      { name: 'README.md', type: 'file', size: '5.2 KB', modified: '2026-01-15' }
    ]
  }

  const toggleFolder = (path) => {
    setExpandedFolders(prev =>
      prev.includes(path)
        ? prev.filter(p => p !== path)
        : [...prev, path]
    )
  }

  const getFileIcon = (name) => {
    if (name.endsWith('.md')) return <FileText className="w-4 h-4 text-hacker-cyan" />
    if (name.endsWith('.py')) return <FileCode className="w-4 h-4 text-hacker-purple" />
    if (name.endsWith('.txt')) return <FileText className="w-4 h-4 text-terminal-textDim" />
    return <File className="w-4 h-4 text-terminal-textDim" />
  }

  const renderTree = (node, path = '', level = 0) => {
    const currentPath = path ? `${path}/${node.name}` : node.name
    const isExpanded = expandedFolders.includes(currentPath)

    if (node.type === 'folder') {
      return (
        <div key={currentPath}>
          <div
            onClick={() => toggleFolder(currentPath)}
            className="flex items-center space-x-2 px-3 py-2 hover:bg-terminal-surface cursor-pointer rounded transition-all"
            style={{ paddingLeft: `${level * 20 + 12}px` }}
          >
            {isExpanded ? (
              <ChevronDown className="w-4 h-4 text-terminal-accent" />
            ) : (
              <ChevronRight className="w-4 h-4 text-terminal-textDim" />
            )}
            <Folder className={`w-4 h-4 ${isExpanded ? 'text-hacker-orange' : 'text-terminal-textDim'}`} />
            <span className={`text-sm font-mono ${isExpanded ? 'text-terminal-text font-bold' : 'text-terminal-textDim'}`}>
              {node.name}
            </span>
            {node.children && (
              <span className="text-xs text-terminal-textDim">
                ({node.children.length})
              </span>
            )}
          </div>
          {isExpanded && node.children && (
            <div>
              {node.children.map(child => renderTree(child, currentPath, level + 1))}
            </div>
          )}
        </div>
      )
    } else {
      return (
        <div
          key={currentPath}
          onClick={() => setSelectedFile(node)}
          className={`flex items-center justify-between px-3 py-2 hover:bg-terminal-surface cursor-pointer rounded transition-all ${
            selectedFile?.name === node.name ? 'bg-terminal-surface border-l-2 border-terminal-accent' : ''
          }`}
          style={{ paddingLeft: `${level * 20 + 32}px` }}
        >
          <div className="flex items-center space-x-2">
            {getFileIcon(node.name)}
            <span className="text-sm font-mono text-terminal-text">{node.name}</span>
          </div>
          <span className="text-xs text-terminal-textDim">{node.size}</span>
        </div>
      )
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-terminal-text glow-text">EXPLORADOR DE ARCHIVOS</h2>
          <p className="text-terminal-textDim mt-1">Estructura del Proyecto RF2</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 terminal-window">
          <div className="terminal-header">
            <div className="flex items-center space-x-2">
              <Folder className="w-4 h-4 text-terminal-accent" />
              <span className="text-sm font-mono font-bold text-terminal-text">ESTRUCTURA</span>
            </div>
          </div>
          <div className="terminal-content max-h-[600px] overflow-y-auto">
            {renderTree(fileStructure)}
          </div>
        </div>

        <div className="lg:col-span-2">
          {selectedFile ? (
            <div className="terminal-window h-full">
              <div className="terminal-header">
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center space-x-2">
                    <Eye className="w-4 h-4 text-terminal-accent" />
                    <span className="text-sm font-mono font-bold text-terminal-text">
                      {selectedFile.name}
                    </span>
                  </div>
                </div>
              </div>
              <div className="terminal-content">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-3 bg-terminal-bg rounded border border-terminal-border">
                    <div className="text-xs text-terminal-textDim mb-1">TAMAÑO</div>
                    <div className="text-lg font-bold text-hacker-cyan">{selectedFile.size}</div>
                  </div>
                  <div className="p-3 bg-terminal-bg rounded border border-terminal-border">
                    <div className="text-xs text-terminal-textDim mb-1">MODIFICADO</div>
                    <div className="text-lg font-bold text-hacker-purple">{selectedFile.modified}</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-terminal-accent font-bold mb-2 text-sm">INFORMACIÓN DEL ARCHIVO</h3>
                    <div className="p-4 bg-terminal-bg rounded border border-terminal-border space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-terminal-textDim">Nombre:</span>
                        <span className="text-terminal-text font-mono">{selectedFile.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-terminal-textDim">Tipo:</span>
                        <span className="text-terminal-text font-mono">
                          {selectedFile.name.split('.').pop().toUpperCase()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-terminal-textDim">Tamaño:</span>
                        <span className="text-terminal-text font-mono">{selectedFile.size}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-terminal-textDim">Última modificación:</span>
                        <span className="text-terminal-text font-mono">{selectedFile.modified}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-terminal-accent font-bold mb-2 text-sm">ACCIONES</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <button className="px-4 py-2 bg-terminal-surface border border-terminal-border rounded hover:border-terminal-accent transition-all text-sm font-mono">
                        Ver Contenido
                      </button>
                      <button className="px-4 py-2 bg-terminal-surface border border-terminal-border rounded hover:border-terminal-accent transition-all text-sm font-mono">
                        Descargar
                      </button>
                      <button className="px-4 py-2 bg-terminal-surface border border-terminal-border rounded hover:border-terminal-accent transition-all text-sm font-mono">
                        Editar
                      </button>
                      <button className="px-4 py-2 bg-terminal-surface border border-terminal-border rounded hover:border-terminal-accent transition-all text-sm font-mono">
                        Copiar Ruta
                      </button>
                    </div>
                  </div>

                  {selectedFile.name.endsWith('.py') && (
                    <div className="p-4 bg-terminal-bg rounded border-l-4 border-hacker-purple">
                      <h4 className="text-hacker-purple font-bold mb-2">Script Python</h4>
                      <p className="text-sm text-terminal-textDim">
                        Este es un script de la capa de ejecución. Puedes ejecutarlo desde la sección EJECUTOR.
                      </p>
                    </div>
                  )}

                  {selectedFile.name.endsWith('.md') && (
                    <div className="p-4 bg-terminal-bg rounded border-l-4 border-hacker-cyan">
                      <h4 className="text-hacker-cyan font-bold mb-2">Directiva Markdown</h4>
                      <p className="text-sm text-terminal-textDim">
                        Esta es una directiva de la capa 1. Define objetivos, entradas, herramientas y salidas.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="terminal-window h-full flex items-center justify-center">
              <div className="text-center">
                <File className="w-16 h-16 text-terminal-textDim mx-auto mb-4 opacity-50" />
                <p className="text-terminal-textDim font-mono">
                  Selecciona un archivo para ver sus detalles
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="terminal-window p-4">
          <h3 className="text-hacker-cyan font-bold mb-2 text-sm">DIRECTIVAS</h3>
          <div className="text-2xl font-bold text-terminal-text mb-1">2</div>
          <div className="text-xs text-terminal-textDim">archivos .md</div>
        </div>
        <div className="terminal-window p-4">
          <h3 className="text-hacker-purple font-bold mb-2 text-sm">SCRIPTS</h3>
          <div className="text-2xl font-bold text-terminal-text mb-1">3</div>
          <div className="text-xs text-terminal-textDim">archivos .py y .txt</div>
        </div>
        <div className="terminal-window p-4">
          <h3 className="text-hacker-orange font-bold mb-2 text-sm">CONFIGURACIÓN</h3>
          <div className="text-2xl font-bold text-terminal-text mb-1">3</div>
          <div className="text-xs text-terminal-textDim">archivos de config</div>
        </div>
      </div>
    </div>
  )
}
