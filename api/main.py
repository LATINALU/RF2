from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import asyncio
import subprocess
import os
import json
from pathlib import Path
from datetime import datetime
import time
import sqlite3
from database import (
    init_database, seed_predefined_tasks,
    TaskDB, ExecutionDB, ResultDB, ChatDB
)

app = FastAPI(title="RF2 Control System API", version="1.0.0")

init_database()
seed_predefined_tasks()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = Path(__file__).parent.parent
DIRECTIVAS_DIR = BASE_DIR / "directiva"
EJECUCION_DIR = BASE_DIR / "ejecucion"
TMP_DIR = BASE_DIR / ".tmp"

TMP_DIR.mkdir(exist_ok=True)

class ScriptExecutionRequest(BaseModel):
    script_name: str
    args: Optional[List[str]] = []

class DirectiveInfo(BaseModel):
    name: str
    path: str
    size: int
    modified: str

class ScriptInfo(BaseModel):
    name: str
    path: str
    size: int
    modified: str

class SystemStatus(BaseModel):
    status: str
    directives_count: int
    scripts_count: int
    uptime: str

class TaskExecutionRequest(BaseModel):
    task_id: int
    parameters: Optional[dict] = {}

class ChatMessage(BaseModel):
    message: str
    role: str = "user"

class TaskCreate(BaseModel):
    name: str
    description: str
    category: str
    script_path: str
    parameters: dict

@app.get("/")
async def root():
    return {
        "message": "RF2 Control System API",
        "version": "1.0.0",
        "status": "online"
    }

@app.get("/api/status", response_model=SystemStatus)
async def get_status():
    directives = list(DIRECTIVAS_DIR.glob("*.md")) if DIRECTIVAS_DIR.exists() else []
    scripts = list(EJECUCION_DIR.glob("*.py")) if EJECUCION_DIR.exists() else []
    
    return SystemStatus(
        status="online",
        directives_count=len(directives),
        scripts_count=len(scripts),
        uptime="99.9%"
    )

@app.get("/api/directives", response_model=List[DirectiveInfo])
async def list_directives():
    if not DIRECTIVAS_DIR.exists():
        return []
    
    directives = []
    for file in DIRECTIVAS_DIR.glob("*.md"):
        stat = file.stat()
        directives.append(DirectiveInfo(
            name=file.name,
            path=str(file.relative_to(BASE_DIR)),
            size=stat.st_size,
            modified=datetime.fromtimestamp(stat.st_mtime).strftime("%Y-%m-%d %H:%M:%S")
        ))
    
    return directives

@app.get("/api/directives/{directive_name}")
async def get_directive_content(directive_name: str):
    file_path = DIRECTIVAS_DIR / directive_name
    
    if not file_path.exists() or not file_path.is_file():
        raise HTTPException(status_code=404, detail="Directiva no encontrada")
    
    try:
        content = file_path.read_text(encoding='utf-8')
        return {"name": directive_name, "content": content}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al leer directiva: {str(e)}")

@app.get("/api/scripts", response_model=List[ScriptInfo])
async def list_scripts():
    if not EJECUCION_DIR.exists():
        return []
    
    scripts = []
    for file in EJECUCION_DIR.glob("*.py"):
        stat = file.stat()
        scripts.append(ScriptInfo(
            name=file.name,
            path=str(file.relative_to(BASE_DIR)),
            size=stat.st_size,
            modified=datetime.fromtimestamp(stat.st_mtime).strftime("%Y-%m-%d %H:%M:%S")
        ))
    
    return scripts

@app.post("/api/execute")
async def execute_script(request: ScriptExecutionRequest):
    script_path = EJECUCION_DIR / request.script_name
    
    if not script_path.exists() or not script_path.is_file():
        raise HTTPException(status_code=404, detail="Script no encontrado")
    
    if not script_path.suffix == '.py':
        raise HTTPException(status_code=400, detail="Solo se pueden ejecutar scripts Python")
    
    try:
        result = subprocess.run(
            ["python", str(script_path)] + request.args,
            cwd=str(BASE_DIR),
            capture_output=True,
            text=True,
            timeout=300
        )
        
        return {
            "success": result.returncode == 0,
            "returncode": result.returncode,
            "stdout": result.stdout,
            "stderr": result.stderr,
            "script": request.script_name
        }
    except subprocess.TimeoutExpired:
        raise HTTPException(status_code=408, detail="Script timeout (5 minutos)")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al ejecutar script: {str(e)}")

class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except:
                pass

manager = ConnectionManager()

@app.websocket("/ws/logs")
async def websocket_logs(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            await manager.broadcast({
                "type": "log",
                "message": data,
                "timestamp": datetime.now().isoformat()
            })
    except WebSocketDisconnect:
        manager.disconnect(websocket)

@app.websocket("/ws/execute/{script_name}")
async def websocket_execute(websocket: WebSocket, script_name: str):
    await websocket.accept()
    
    script_path = EJECUCION_DIR / script_name
    
    if not script_path.exists():
        await websocket.send_json({
            "type": "error",
            "message": f"Script {script_name} no encontrado"
        })
        await websocket.close()
        return
    
    try:
        await websocket.send_json({
            "type": "info",
            "message": f"Iniciando ejecución de {script_name}..."
        })
        
        process = await asyncio.create_subprocess_exec(
            "python", str(script_path),
            cwd=str(BASE_DIR),
            stdout=asyncio.subprocess.PIPE,
            stderr=asyncio.subprocess.PIPE
        )
        
        async def read_stream(stream, stream_type):
            while True:
                line = await stream.readline()
                if not line:
                    break
                await websocket.send_json({
                    "type": stream_type,
                    "message": line.decode().strip()
                })
        
        await asyncio.gather(
            read_stream(process.stdout, "stdout"),
            read_stream(process.stderr, "stderr")
        )
        
        await process.wait()
        
        await websocket.send_json({
            "type": "complete",
            "returncode": process.returncode,
            "message": f"Script finalizado con código {process.returncode}"
        })
        
    except Exception as e:
        await websocket.send_json({
            "type": "error",
            "message": f"Error: {str(e)}"
        })
    finally:
        await websocket.close()

@app.get("/api/tasks")
async def get_all_tasks():
    """Obtiene todas las tareas disponibles"""
    tasks = TaskDB.get_all_tasks()
    return {"tasks": tasks}

@app.get("/api/tasks/{task_id}")
async def get_task(task_id: int):
    """Obtiene una tarea específica por ID"""
    task = TaskDB.get_task_by_id(task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Tarea no encontrada")
    return task

@app.post("/api/tasks/{task_id}/favorite")
async def toggle_task_favorite(task_id: int):
    """Marca/desmarca una tarea como favorita"""
    TaskDB.toggle_favorite(task_id)
    return {"success": True}

@app.post("/api/tasks/execute")
async def execute_task(request: TaskExecutionRequest):
    """Ejecuta una tarea predefinida"""
    task = TaskDB.get_task_by_id(request.task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Tarea no encontrada")
    
    TaskDB.increment_usage(request.task_id)
    
    execution_id = ExecutionDB.create_execution(request.task_id)
    
    script_path = BASE_DIR / task['script_path']
    
    if not script_path.exists():
        ExecutionDB.update_execution(
            execution_id, 
            "error", 
            error=f"Script no encontrado: {task['script_path']}"
        )
        return {
            "success": False,
            "execution_id": execution_id,
            "error": "Script no encontrado"
        }
    
    start_time = time.time()
    
    try:
        result = subprocess.run(
            ["python", str(script_path)],
            cwd=str(BASE_DIR),
            capture_output=True,
            text=True,
            timeout=300
        )
        
        execution_time = time.time() - start_time
        
        status = "success" if result.returncode == 0 else "error"
        
        ExecutionDB.update_execution(
            execution_id,
            status,
            output=result.stdout,
            error=result.stderr if result.returncode != 0 else None,
            execution_time=execution_time
        )
        
        if result.returncode == 0 and result.stdout:
            ResultDB.save_result(
                execution_id,
                "output",
                result.stdout
            )
        
        return {
            "success": result.returncode == 0,
            "execution_id": execution_id,
            "output": result.stdout,
            "error": result.stderr if result.returncode != 0 else None,
            "execution_time": execution_time
        }
        
    except subprocess.TimeoutExpired:
        ExecutionDB.update_execution(
            execution_id,
            "timeout",
            error="Timeout después de 5 minutos"
        )
        raise HTTPException(status_code=408, detail="Timeout de ejecución")
    except Exception as e:
        ExecutionDB.update_execution(
            execution_id,
            "error",
            error=str(e)
        )
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/executions")
async def get_executions(limit: int = 50):
    """Obtiene el historial de ejecuciones"""
    executions = ExecutionDB.get_recent_executions(limit)
    return {"executions": executions}

@app.get("/api/executions/{execution_id}/results")
async def get_execution_results(execution_id: int):
    """Obtiene los resultados de una ejecución específica"""
    results = ResultDB.get_results_by_execution(execution_id)
    return {"results": results}

@app.post("/api/chat")
async def chat_message(message: ChatMessage):
    """Procesa un mensaje de chat y puede generar una nueva tarea"""
    ChatDB.save_message(message.message, message.role)
    
    response_text = f"Recibí tu solicitud: '{message.message}'. Estoy procesando tu petición..."
    
    ChatDB.save_message(response_text, "assistant")
    
    return {
        "response": response_text,
        "task_generated": None
    }

@app.get("/api/chat/history")
async def get_chat_history(limit: int = 100):
    """Obtiene el historial de chat"""
    history = ChatDB.get_chat_history(limit)
    return {"history": history}

@app.post("/api/tasks/create")
async def create_task(task: TaskCreate):
    """Crea una nueva tarea personalizada"""
    conn = sqlite3.connect(BASE_DIR / "rf2_database.db")
    cursor = conn.cursor()
    
    cursor.execute('''
        INSERT INTO tasks (name, description, category, script_path, parameters)
        VALUES (?, ?, ?, ?, ?)
    ''', (task.name, task.description, task.category, task.script_path, json.dumps(task.parameters)))
    
    task_id = cursor.lastrowid
    conn.commit()
    conn.close()
    
    return {"success": True, "task_id": task_id}

@app.get("/api/files")
async def list_files():
    def scan_directory(path: Path, relative_to: Path):
        items = []
        try:
            for item in sorted(path.iterdir()):
                if item.name.startswith('.') and item.name not in ['.env', '.gitignore', '.tmp']:
                    continue
                
                stat = item.stat()
                item_data = {
                    "name": item.name,
                    "type": "folder" if item.is_dir() else "file",
                    "path": str(item.relative_to(relative_to)),
                    "size": stat.st_size if item.is_file() else 0,
                    "modified": datetime.fromtimestamp(stat.st_mtime).strftime("%Y-%m-%d")
                }
                
                if item.is_dir():
                    item_data["children"] = scan_directory(item, relative_to)
                
                items.append(item_data)
        except PermissionError:
            pass
        
        return items
    
    return {
        "name": BASE_DIR.name,
        "type": "folder",
        "children": scan_directory(BASE_DIR, BASE_DIR)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
