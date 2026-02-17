import { useState, useEffect, useRef } from 'react'
import { MessageSquare, Send, Sparkles, Loader } from 'lucide-react'
import axios from 'axios'

export default function ChatInterface() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    loadChatHistory()
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const loadChatHistory = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/chat/history')
      setMessages(response.data.history)
    } catch (error) {
      console.error('Error loading chat history:', error)
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMessage = {
      message: input,
      role: 'user',
      created_at: new Date().toISOString()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await axios.post('http://localhost:8000/api/chat', {
        message: input,
        role: 'user'
      })

      const assistantMessage = {
        message: response.data.response,
        role: 'assistant',
        task_generated: response.data.task_generated,
        created_at: new Date().toISOString()
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage = {
        message: 'Error al procesar tu mensaje. Por favor intenta de nuevo.',
        role: 'assistant',
        created_at: new Date().toISOString()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const suggestedPrompts = [
    "Crear una tarea para analizar logs de servidor",
    "Necesito automatizar el envío de reportes diarios",
    "Quiero una tarea que comprima imágenes automáticamente",
    "Crear script para backup de base de datos MySQL"
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-terminal-text glow-text">CHAT ASISTENTE</h2>
          <p className="text-terminal-textDim mt-1">Solicita Nuevas Tareas o Automatizaciones</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-terminal-surface border border-terminal-accent rounded-lg">
          <Sparkles className="w-5 h-5 text-terminal-accent animate-pulse" />
          <span className="text-terminal-accent font-mono font-bold">IA ACTIVA</span>
        </div>
      </div>

      <div className="terminal-window h-[600px] flex flex-col">
        <div className="terminal-header">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-4 h-4 text-terminal-accent" />
            <span className="text-sm font-mono font-bold text-terminal-text">
              CONVERSACIÓN
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-terminal-bg">
          {messages.length === 0 && (
            <div className="text-center py-12">
              <Sparkles className="w-16 h-16 text-terminal-accent mx-auto mb-4 opacity-50" />
              <p className="text-terminal-textDim font-mono mb-6">
                ¡Hola! Soy tu asistente de automatización. <br />
                Puedo ayudarte a crear nuevas tareas personalizadas.
              </p>
              <div className="space-y-2">
                <p className="text-terminal-accent text-sm font-bold mb-3">Sugerencias:</p>
                {suggestedPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => setInput(prompt)}
                    className="block w-full text-left px-4 py-2 bg-terminal-surface border border-terminal-border rounded hover:border-terminal-accent transition-all text-sm text-terminal-textDim hover:text-terminal-text"
                  >
                    💡 {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-terminal-accent text-terminal-bg'
                    : 'bg-terminal-surface border border-terminal-border text-terminal-text'
                }`}
              >
                <div className="flex items-start space-x-2">
                  {msg.role === 'assistant' && (
                    <Sparkles className="w-4 h-4 text-terminal-accent flex-shrink-0 mt-1" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm whitespace-pre-wrap">{msg.message}</p>
                    {msg.task_generated && (
                      <div className="mt-3 p-3 bg-terminal-bg rounded border border-terminal-accent">
                        <p className="text-xs text-terminal-accent font-bold mb-2">
                          ✓ Tarea generada
                        </p>
                        <p className="text-xs text-terminal-textDim">
                          {msg.task_generated}
                        </p>
                      </div>
                    )}
                    <p className="text-xs text-terminal-textDim mt-2 opacity-70">
                      {new Date(msg.created_at).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-terminal-surface border border-terminal-border p-4 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Loader className="w-4 h-4 text-terminal-accent animate-spin" />
                  <span className="text-sm text-terminal-textDim">Procesando...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-terminal-border bg-terminal-surface">
          <div className="flex space-x-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Describe la tarea que necesitas automatizar..."
              className="flex-1 px-4 py-3 bg-terminal-bg border border-terminal-border rounded-lg text-terminal-text placeholder-terminal-textDim focus:border-terminal-accent focus:outline-none font-mono text-sm resize-none"
              rows="2"
              disabled={loading}
            />
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              className="px-6 py-3 bg-terminal-accent text-terminal-bg rounded-lg hover:bg-terminal-accent/80 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 font-mono font-bold"
            >
              <Send className="w-4 h-4" />
              <span>ENVIAR</span>
            </button>
          </div>
          <p className="text-xs text-terminal-textDim mt-2 font-mono">
            Presiona Enter para enviar • Shift+Enter para nueva línea
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="terminal-window p-4">
          <h3 className="text-terminal-accent font-bold mb-2 text-sm">CAPACIDADES</h3>
          <ul className="text-xs text-terminal-textDim space-y-1">
            <li>• Crear tareas personalizadas</li>
            <li>• Sugerir automatizaciones</li>
            <li>• Generar scripts Python</li>
            <li>• Configurar parámetros</li>
          </ul>
        </div>

        <div className="terminal-window p-4">
          <h3 className="text-hacker-purple font-bold mb-2 text-sm">EJEMPLOS</h3>
          <ul className="text-xs text-terminal-textDim space-y-1">
            <li>• "Analizar logs de Apache"</li>
            <li>• "Backup automático diario"</li>
            <li>• "Comprimir videos en carpeta"</li>
            <li>• "Enviar reporte por email"</li>
          </ul>
        </div>

        <div className="terminal-window p-4">
          <h3 className="text-hacker-orange font-bold mb-2 text-sm">ESTADÍSTICAS</h3>
          <div className="space-y-1 text-xs text-terminal-textDim">
            <div>Mensajes: {messages.length}</div>
            <div>Tareas generadas: {messages.filter(m => m.task_generated).length}</div>
            <div>Sesión activa</div>
          </div>
        </div>
      </div>
    </div>
  )
}
