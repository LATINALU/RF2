# Arquitectura de 3 Capas para Sistemas Agénticos

Este proyecto implementa una arquitectura de 3 capas que separa responsabilidades para maximizar la confiabilidad en sistemas que combinan LLMs con lógica de negocio determinista.

## 🏗️ Estructura del Proyecto

```
RF2/
├── directiva/              # Capa 1: Procedimientos Operativos Estándar (POEs)
│   ├── ejemplo_procesamiento_datos.md
│   └── ejemplo_api_request.md
├── ejecucion/             # Capa 3: Scripts Python deterministas
│   ├── procesar_csv.py
│   ├── api_client.py
│   └── requirements.txt
├── .tmp/                  # Archivos temporales e intermedios (no se commitean)
├── .env                   # Variables de entorno y API keys
├── .gitignore            # Archivos a ignorar en git
└── README.md             # Este archivo
```

## 📋 Las 3 Capas

### Capa 1: Directiva (Qué hacer)
- **Ubicación**: `directiva/`
- **Formato**: Archivos Markdown
- **Propósito**: Definir objetivos, entradas, herramientas, salidas y casos límite
- **Contenido**: Instrucciones en lenguaje natural, como POEs para un empleado

### Capa 2: Orquestación (Toma de decisiones)
- **Responsable**: El agente LLM (tú)
- **Tareas**: 
  - Leer directivas
  - Llamar herramientas en el orden correcto
  - Manejar errores
  - Actualizar directivas con aprendizajes

### Capa 3: Ejecución (Hacer el trabajo)
- **Ubicación**: `ejecucion/`
- **Formato**: Scripts Python
- **Propósito**: Código determinista, confiable y testeable
- **Responsabilidades**:
  - Llamadas a APIs
  - Procesamiento de datos
  - Operaciones de archivos
  - Interacciones con bases de datos

## 🚀 Inicio Rápido

### Opción 1: Interfaz Web (Recomendado)

La forma más fácil de usar RF2 es a través de la interfaz web profesional estilo terminal/hacker:

```bash
# 1. Instalar dependencias (solo la primera vez)
INSTALL.bat

# 2. Iniciar el sistema completo
START.bat
```

Luego abre tu navegador en:
- **Frontend**: http://localhost:5173
- **API Docs**: http://localhost:8000/docs

### Opción 2: Línea de Comandos

#### 1. Instalar Dependencias

```bash
cd C:\Users\TheosKek\Desktop\RF2
pip install -r ejecucion/requirements.txt
```

#### 2. Configurar Variables de Entorno

Edita el archivo `.env` y agrega tus credenciales:

```env
API_KEY=tu_clave_aqui
API_BASE_URL=https://api.example.com
```

#### 3. Ejecutar un Script de Ejemplo

```bash
# Procesar un archivo CSV
python ejecucion/procesar_csv.py

# Hacer una petición a una API
python ejecucion/api_client.py
```

## 📁 Gestión de Archivos

### Archivos Temporales vs Entregables

- **Temporales** (`.tmp/`): Archivos intermedios que se regeneran. Nunca se commitean.
- **Entregables**: Google Sheets, Google Slides u otras salidas en la nube accesibles al usuario.

### Principio Clave
Los archivos locales son solo para procesamiento. Los entregables viven en servicios en la nube donde el usuario puede acceder a ellos. Todo en `.tmp/` puede ser eliminado y regenerado.

## 🔄 Ciclo de Auto-corrección

Cuando algo falla:

1. **Corregir**: Lee el error y el stack trace
2. **Actualizar herramienta**: Modifica el script
3. **Probar**: Asegúrate de que funcione
4. **Actualizar directiva**: Documenta el aprendizaje
5. **Sistema mejorado**: El sistema ahora es más robusto

## 🎯 Principios Operativos

### 1. Verifica Herramientas Primero
Antes de escribir un script nuevo, revisa `ejecucion/` según tu directiva. Solo crea nuevos scripts si no existe ninguno adecuado.

### 2. Auto-corrección
- Lee mensajes de error y stack traces
- Corrige el script y prueba de nuevo
- Actualiza la directiva con lo aprendido
- Consulta al usuario antes de usar tokens/créditos pagados

### 3. Actualiza Directivas
Las directivas son documentos vivos. Actualízalas cuando descubras:
- Restricciones de API
- Mejores enfoques
- Errores comunes
- Expectativas de tiempo

**Importante**: No crees ni sobrescribas directivas sin preguntar, a menos que se te indique explícitamente.

## 🎨 Ejemplos Incluidos

### Procesamiento de Datos CSV
- **Directiva**: `directiva/ejemplo_procesamiento_datos.md`
- **Script**: `ejecucion/procesar_csv.py`
- **Funcionalidad**: Limpieza, validación y transformación de datos

### Cliente de API
- **Directiva**: `directiva/ejemplo_api_request.md`
- **Script**: `ejecucion/api_client.py`
- **Funcionalidad**: Peticiones HTTP con retry logic y rate limiting

## 📊 Por Qué Funciona

Si haces todo manualmente, los errores se acumulan:
- 90% de precisión por paso = 59% de éxito en 5 pasos

**Solución**: Trasladar la complejidad a código determinista. El LLM se enfoca solo en la toma de decisiones.

## 🛠️ Próximos Pasos

1. Revisa las directivas de ejemplo en `directiva/`
2. Examina los scripts en `ejecucion/`
3. Crea tus propias directivas según tus necesidades
4. Desarrolla scripts deterministas para tareas repetitivas
5. Deja que el agente orqueste el flujo de trabajo

## 🖥️ Interfaz Web

RF2 incluye una **interfaz web profesional estilo terminal/hacker** con las siguientes características:

### Características Principales

- ⚡ **Dashboard**: Vista general del sistema con métricas en tiempo real
- 📋 **Visor de Directivas**: Explora y visualiza POEs en Markdown
- 🚀 **Ejecutor de Scripts**: Ejecuta scripts Python con logs en tiempo real
- 💻 **Terminal Interactiva**: Comandos del sistema con historial
- 📁 **Explorador de Archivos**: Navega por la estructura del proyecto

### Stack Tecnológico

**Frontend**:
- React 19 + Vite
- TailwindCSS (tema oscuro con efectos neón)
- Lucide React (iconos)
- WebSocket para comunicación en tiempo real

**Backend**:
- FastAPI + Uvicorn
- WebSocket support
- API REST completa

### Inicio Rápido

```bash
# Instalar (solo primera vez)
INSTALL.bat

# Iniciar sistema
START.bat
```

Accede a http://localhost:5173 para usar la interfaz.

Para más detalles, consulta `@C:\Users\TheosKek\Desktop\RF2\WEB_README.md:1`.

## 📝 Notas

- Los scripts deben estar bien comentados
- Usa `.env` para credenciales sensibles
- Mantén `.tmp/` limpio (se regenera automáticamente)
- Actualiza directivas conforme aprendes
- La interfaz web facilita la visualización y ejecución de tareas

---

**Sé pragmático. Sé confiable. Auto-corrige.**
