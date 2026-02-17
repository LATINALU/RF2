import { useState, useEffect } from 'react'
import { Play, Star, Search, Filter, Zap, TrendingUp } from 'lucide-react'
import axios from 'axios'

export default function TaskLibrary() {
  const [tasks, setTasks] = useState([])
  const [filteredTasks, setFilteredTasks] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(true)
  const [executing, setExecuting] = useState(null)

  useEffect(() => {
    loadTasks()
  }, [])

  useEffect(() => {
    filterTasks()
  }, [searchTerm, selectedCategory, tasks])

  const loadTasks = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/tasks')
      setTasks(response.data.tasks)
      setLoading(false)
    } catch (error) {
      console.error('Error loading tasks:', error)
      setLoading(false)
    }
  }

  const filterTasks = () => {
    let filtered = tasks

    if (searchTerm) {
      filtered = filtered.filter(task =>
        task.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(task => task.category === selectedCategory)
    }

    setFilteredTasks(filtered)
  }

  const executeTask = async (taskId) => {
    setExecuting(taskId)
    try {
      const response = await axios.post('http://localhost:8000/api/tasks/execute', {
        task_id: taskId,
        parameters: {}
      })
      
      alert(response.data.success ? '✓ Tarea ejecutada exitosamente' : '✗ Error en la ejecución')
      loadTasks()
    } catch (error) {
      alert('Error al ejecutar la tarea')
    } finally {
      setExecuting(null)
    }
  }

  const toggleFavorite = async (taskId) => {
    try {
      await axios.post(`http://localhost:8000/api/tasks/${taskId}/favorite`)
      loadTasks()
    } catch (error) {
      console.error('Error toggling favorite:', error)
    }
  }

  const categories = ['all', ...new Set(tasks.map(t => t.category))]

  const getCategoryIcon = (category) => {
    const icons = {
      'Procesamiento de Datos': '📊',
      'API': '🔌',
      'Web Scraping': '🕷️',
      'Machine Learning': '🤖',
      'Reportes': '📄',
      'Comunicación': '📧',
      'Mantenimiento': '🔧',
      'Media': '🎨',
      'Utilidades': '⚙️',
      'Seguridad': '🔒',
      'Monitoreo': '📈',
      'Integración': '🔗',
      'Desarrollo': '💻'
    }
    return icons[category] || '📦'
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-terminal-accent animate-pulse">Cargando tareas...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-terminal-text glow-text">BIBLIOTECA DE TAREAS</h2>
          <p className="text-terminal-textDim mt-1">20 Tareas Predefinidas Más Solicitadas</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-terminal-surface border border-terminal-accent rounded-lg">
          <Zap className="w-5 h-5 text-terminal-accent animate-pulse" />
          <span className="text-terminal-accent font-mono font-bold">{tasks.length} TAREAS</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-terminal-textDim" />
            <input
              type="text"
              placeholder="Buscar tareas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-terminal-surface border border-terminal-border rounded-lg text-terminal-text placeholder-terminal-textDim focus:border-terminal-accent focus:outline-none font-mono"
            />
          </div>
        </div>

        <div className="relative">
          <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-terminal-textDim" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-terminal-surface border border-terminal-border rounded-lg text-terminal-text focus:border-terminal-accent focus:outline-none font-mono appearance-none cursor-pointer"
          >
            <option value="all">Todas las categorías</option>
            {categories.filter(c => c !== 'all').map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTasks.map(task => (
          <div
            key={task.id}
            className="terminal-window p-4 hover:border-terminal-accent transition-all group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{getCategoryIcon(task.category)}</span>
                <div className="flex flex-col">
                  <h3 className="text-terminal-text font-bold text-sm font-mono">{task.name}</h3>
                  <span className="text-xs text-terminal-textDim">{task.category}</span>
                </div>
              </div>
              <button
                onClick={() => toggleFavorite(task.id)}
                className="transition-all"
              >
                <Star
                  className={`w-5 h-5 ${
                    task.is_favorite
                      ? 'text-terminal-warning fill-terminal-warning'
                      : 'text-terminal-textDim hover:text-terminal-warning'
                  }`}
                />
              </button>
            </div>

            <p className="text-xs text-terminal-textDim mb-4 line-clamp-2">
              {task.description}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs text-terminal-textDim">
                <TrendingUp className="w-3 h-3" />
                <span>{task.usage_count} usos</span>
              </div>
              <button
                onClick={() => executeTask(task.id)}
                disabled={executing === task.id}
                className="flex items-center space-x-1 px-3 py-1 bg-terminal-accent text-terminal-bg rounded hover:bg-terminal-accent/80 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-xs font-mono font-bold"
              >
                <Play className="w-3 h-3" />
                <span>{executing === task.id ? 'EJECUTANDO...' : 'EJECUTAR'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredTasks.length === 0 && (
        <div className="terminal-window p-12 text-center">
          <p className="text-terminal-textDim">No se encontraron tareas que coincidan con tu búsqueda</p>
        </div>
      )}
    </div>
  )
}
