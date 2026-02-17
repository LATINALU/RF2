# RF2 Control System - Interfaz Web

Interfaz web profesional estilo terminal/hacker para el sistema RF2 de arquitectura de 3 capas.

## 🎨 Características de la Interfaz

### Diseño Profesional-Ejecutivo-Hacker-Terminal
- **Tema oscuro** con colores verde neón (#00ff41) y cian (#00ffff)
- **Efectos visuales**: Scan lines, glow effects, animaciones suaves
- **Tipografía monoespaciada** estilo terminal
- **Grid background** con efecto de matriz
- **Responsive design** adaptable a cualquier pantalla

### Componentes Principales

#### 1. Dashboard
- Vista general del sistema
- Métricas en tiempo real (directivas, scripts, ejecuciones)
- Actividad reciente del sistema
- Visualización de la arquitectura de 3 capas
- Accesos rápidos a funciones principales

#### 2. Directivas
- Explorador de directivas (POEs en Markdown)
- Búsqueda y filtrado
- Visualización de contenido con formato
- Exportación de directivas
- Categorización por tipo

#### 3. Ejecutor de Scripts
- Lista de scripts Python disponibles
- Ejecución con output en tiempo real
- Logs coloreados por tipo (info, success, error)
- Métricas de ejecución (tiempo, líneas de output)
- Control de ejecución (start/stop)

#### 4. Terminal Interactiva
- Comandos disponibles:
  - `help` - Ayuda
  - `status` - Estado del sistema
  - `list-scripts` - Listar scripts
  - `list-directives` - Listar directivas
  - `run <script>` - Ejecutar script
  - `clear` - Limpiar terminal
  - `info` - Información del sistema
- Historial de comandos (↑/↓)
- Exportación de logs
- Autocompletado

#### 5. Explorador de Archivos
- Navegación por estructura del proyecto
- Vista de árbol expandible
- Información detallada de archivos
- Acciones rápidas (ver, descargar, editar)
- Estadísticas por tipo de archivo

## 🚀 Inicio Rápido

### Instalación

```bash
# Opción 1: Usar script de instalación (Windows)
INSTALL.bat

# Opción 2: Manual
cd web
npm install

cd ../api
pip install -r requirements.txt
```

### Ejecución

```bash
# Opción 1: Usar script de inicio (Windows)
START.bat

# Opción 2: Manual - Terminal 1 (Backend)
cd api
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Opción 2: Manual - Terminal 2 (Frontend)
cd web
npm run dev
```

### Acceso

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs (Swagger UI)

## 🛠️ Stack Tecnológico

### Frontend
- **React 19** - Framework UI
- **Vite** - Build tool y dev server
- **TailwindCSS 3** - Estilos y diseño
- **Lucide React** - Iconos
- **React Markdown** - Renderizado de Markdown
- **Axios** - Cliente HTTP

### Backend
- **FastAPI** - Framework API REST
- **Uvicorn** - Servidor ASGI
- **WebSockets** - Comunicación en tiempo real
- **Pydantic** - Validación de datos

## 📡 API Endpoints

### REST API

#### Sistema
- `GET /` - Información de la API
- `GET /api/status` - Estado del sistema

#### Directivas
- `GET /api/directives` - Listar directivas
- `GET /api/directives/{name}` - Obtener contenido de directiva

#### Scripts
- `GET /api/scripts` - Listar scripts
- `POST /api/execute` - Ejecutar script

#### Archivos
- `GET /api/files` - Estructura de archivos del proyecto

### WebSocket

#### Logs en Tiempo Real
```javascript
const ws = new WebSocket('ws://localhost:8000/ws/logs')
ws.onmessage = (event) => {
  const data = JSON.parse(event.data)
  console.log(data.message)
}
```

#### Ejecución de Scripts
```javascript
const ws = new WebSocket('ws://localhost:8000/ws/execute/script.py')
ws.onmessage = (event) => {
  const data = JSON.parse(event.data)
  // data.type: 'info', 'stdout', 'stderr', 'complete', 'error'
  console.log(data.message)
}
```

## 🎨 Personalización de Colores

Los colores están definidos en `web/tailwind.config.js`:

```javascript
colors: {
  terminal: {
    bg: '#0a0e14',        // Fondo principal
    surface: '#0f1419',   // Superficies
    border: '#1a1f29',    // Bordes
    text: '#00ff41',      // Texto principal (verde)
    textDim: '#00cc33',   // Texto secundario
    accent: '#00ffff',    // Acentos (cian)
    warning: '#ffaa00',   // Advertencias
    error: '#ff0055',     // Errores
    success: '#00ff41',   // Éxito
  },
  hacker: {
    green: '#00ff41',
    cyan: '#00ffff',
    purple: '#bd93f9',
    pink: '#ff79c6',
    orange: '#ffb86c',
  }
}
```

## 📦 Estructura del Proyecto Web

```
web/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx          # Panel principal
│   │   ├── DirectiveViewer.jsx    # Visor de directivas
│   │   ├── ScriptExecutor.jsx     # Ejecutor de scripts
│   │   ├── TerminalView.jsx       # Terminal interactiva
│   │   └── FileExplorer.jsx       # Explorador de archivos
│   ├── App.jsx                    # Componente principal
│   ├── main.jsx                   # Punto de entrada
│   └── index.css                  # Estilos globales
├── public/                        # Archivos estáticos
├── index.html                     # HTML principal
├── package.json                   # Dependencias
├── tailwind.config.js             # Configuración de Tailwind
├── postcss.config.js              # Configuración de PostCSS
└── vite.config.js                 # Configuración de Vite

api/
├── main.py                        # API FastAPI
└── requirements.txt               # Dependencias Python
```

## 🔧 Desarrollo

### Agregar Nuevos Componentes

```jsx
// Crear componente en src/components/NuevoComponente.jsx
import { useState } from 'react'
import { Icon } from 'lucide-react'

export default function NuevoComponente() {
  return (
    <div className="terminal-window">
      <div className="terminal-header">
        <Icon className="w-4 h-4 text-terminal-accent" />
        <span>TÍTULO</span>
      </div>
      <div className="terminal-content">
        {/* Contenido */}
      </div>
    </div>
  )
}
```

### Agregar Nuevos Endpoints

```python
# En api/main.py
@app.get("/api/nuevo-endpoint")
async def nuevo_endpoint():
    return {"message": "Respuesta"}
```

## 🐛 Troubleshooting

### El frontend no inicia
```bash
cd web
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### El backend no inicia
```bash
cd api
pip install -r requirements.txt --upgrade
python -m uvicorn main:app --reload
```

### Error de CORS
Verifica que el frontend esté en `http://localhost:5173` o actualiza `allow_origins` en `api/main.py`.

### Estilos no se aplican
```bash
cd web
npm run build
# O reinicia el servidor de desarrollo
```

## 📝 Notas

- Los **WebSockets** permiten comunicación bidireccional en tiempo real
- Los **componentes** son completamente funcionales y listos para usar
- El **diseño** es totalmente responsive y adaptable
- La **API** incluye documentación automática en `/docs`
- Los **logs** se pueden exportar desde la terminal

## 🚀 Próximos Pasos

1. Conectar el frontend con el backend real
2. Implementar autenticación de usuarios
3. Agregar más comandos a la terminal
4. Crear sistema de notificaciones
5. Implementar edición de directivas en línea
6. Agregar gráficas y métricas avanzadas

---

**Desarrollado con ❤️ para RF2 Control System**
