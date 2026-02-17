import sqlite3
from datetime import datetime
from pathlib import Path
from typing import List, Dict, Optional
import json

BASE_DIR = Path(__file__).parent.parent
DB_PATH = BASE_DIR / "rf2_database.db"

def init_database():
    """Inicializa la base de datos con las tablas necesarias"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT,
            category TEXT,
            script_path TEXT,
            parameters TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            is_favorite BOOLEAN DEFAULT 0,
            usage_count INTEGER DEFAULT 0
        )
    ''')
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS executions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            task_id INTEGER,
            status TEXT,
            output TEXT,
            error TEXT,
            execution_time REAL,
            started_at TIMESTAMP,
            completed_at TIMESTAMP,
            FOREIGN KEY (task_id) REFERENCES tasks (id)
        )
    ''')
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS results (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            execution_id INTEGER,
            result_type TEXT,
            result_data TEXT,
            file_path TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (execution_id) REFERENCES executions (id)
        )
    ''')
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS chat_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            message TEXT NOT NULL,
            role TEXT NOT NULL,
            task_generated TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    conn.commit()
    conn.close()

def seed_predefined_tasks():
    """Inserta las 20 tareas más solicitadas"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    cursor.execute("SELECT COUNT(*) FROM tasks")
    if cursor.fetchone()[0] > 0:
        conn.close()
        return
    
    predefined_tasks = [
        {
            "name": "Procesar CSV",
            "description": "Limpia y procesa archivos CSV con validación de datos",
            "category": "Procesamiento de Datos",
            "script_path": "ejecucion/procesar_csv.py",
            "parameters": json.dumps({"input": ".tmp/input_data.csv", "output": ".tmp/output_data.csv"})
        },
        {
            "name": "Consulta API REST",
            "description": "Realiza peticiones HTTP con retry logic y rate limiting",
            "category": "API",
            "script_path": "ejecucion/api_client.py",
            "parameters": json.dumps({"endpoint": "/api/data", "method": "GET"})
        },
        {
            "name": "Scraping Web",
            "description": "Extrae datos de sitios web con BeautifulSoup",
            "category": "Web Scraping",
            "script_path": "ejecucion/web_scraper.py",
            "parameters": json.dumps({"url": "", "selectors": []})
        },
        {
            "name": "Análisis de Sentimientos",
            "description": "Analiza sentimientos en textos usando NLP",
            "category": "Machine Learning",
            "script_path": "ejecucion/sentiment_analysis.py",
            "parameters": json.dumps({"text_file": ".tmp/texts.txt"})
        },
        {
            "name": "Generación de Reportes PDF",
            "description": "Crea reportes en PDF con gráficas y tablas",
            "category": "Reportes",
            "script_path": "ejecucion/generate_pdf_report.py",
            "parameters": json.dumps({"template": "default", "data": ".tmp/data.json"})
        },
        {
            "name": "Envío de Emails",
            "description": "Envía emails masivos con plantillas personalizadas",
            "category": "Comunicación",
            "script_path": "ejecucion/send_emails.py",
            "parameters": json.dumps({"recipients": [], "template": "default"})
        },
        {
            "name": "Backup de Base de Datos",
            "description": "Realiza backup automático de bases de datos",
            "category": "Mantenimiento",
            "script_path": "ejecucion/db_backup.py",
            "parameters": json.dumps({"db_type": "postgresql", "output": ".tmp/backup/"})
        },
        {
            "name": "Compresión de Imágenes",
            "description": "Optimiza y comprime imágenes manteniendo calidad",
            "category": "Media",
            "script_path": "ejecucion/compress_images.py",
            "parameters": json.dumps({"input_dir": ".tmp/images/", "quality": 85})
        },
        {
            "name": "Conversión de Formatos",
            "description": "Convierte archivos entre diferentes formatos",
            "category": "Utilidades",
            "script_path": "ejecucion/format_converter.py",
            "parameters": json.dumps({"from": "xlsx", "to": "csv"})
        },
        {
            "name": "Validación de Datos",
            "description": "Valida datos contra esquemas predefinidos",
            "category": "Procesamiento de Datos",
            "script_path": "ejecucion/data_validator.py",
            "parameters": json.dumps({"schema": "default", "data": ".tmp/data.json"})
        },
        {
            "name": "Generación de QR Codes",
            "description": "Genera códigos QR personalizados",
            "category": "Utilidades",
            "script_path": "ejecucion/generate_qr.py",
            "parameters": json.dumps({"data": "", "size": 300})
        },
        {
            "name": "Extracción de Texto OCR",
            "description": "Extrae texto de imágenes usando OCR",
            "category": "Media",
            "script_path": "ejecucion/ocr_extract.py",
            "parameters": json.dumps({"image_path": ".tmp/image.png"})
        },
        {
            "name": "Sincronización de Archivos",
            "description": "Sincroniza archivos entre directorios o servidores",
            "category": "Mantenimiento",
            "script_path": "ejecucion/file_sync.py",
            "parameters": json.dumps({"source": "", "destination": ""})
        },
        {
            "name": "Monitoreo de Sistema",
            "description": "Monitorea recursos del sistema (CPU, RAM, Disco)",
            "category": "Monitoreo",
            "script_path": "ejecucion/system_monitor.py",
            "parameters": json.dumps({"interval": 60, "alert_threshold": 80})
        },
        {
            "name": "Generación de Contraseñas",
            "description": "Genera contraseñas seguras aleatorias",
            "category": "Seguridad",
            "script_path": "ejecucion/password_generator.py",
            "parameters": json.dumps({"length": 16, "include_symbols": True})
        },
        {
            "name": "Análisis de Logs",
            "description": "Analiza archivos de logs y detecta patrones",
            "category": "Monitoreo",
            "script_path": "ejecucion/log_analyzer.py",
            "parameters": json.dumps({"log_file": ".tmp/app.log"})
        },
        {
            "name": "Exportar a Google Sheets",
            "description": "Exporta datos a Google Sheets",
            "category": "Integración",
            "script_path": "ejecucion/export_to_sheets.py",
            "parameters": json.dumps({"spreadsheet_id": "", "data": ".tmp/data.csv"})
        },
        {
            "name": "Notificaciones Slack",
            "description": "Envía notificaciones a canales de Slack",
            "category": "Comunicación",
            "script_path": "ejecucion/slack_notify.py",
            "parameters": json.dumps({"channel": "#general", "message": ""})
        },
        {
            "name": "Clasificación de Archivos",
            "description": "Organiza archivos por tipo, fecha o tamaño",
            "category": "Utilidades",
            "script_path": "ejecucion/file_classifier.py",
            "parameters": json.dumps({"source_dir": ".tmp/", "criteria": "type"})
        },
        {
            "name": "Generación de Datos de Prueba",
            "description": "Genera datos ficticios para testing",
            "category": "Desarrollo",
            "script_path": "ejecucion/generate_test_data.py",
            "parameters": json.dumps({"count": 100, "format": "json"})
        }
    ]
    
    for task in predefined_tasks:
        cursor.execute('''
            INSERT INTO tasks (name, description, category, script_path, parameters)
            VALUES (?, ?, ?, ?, ?)
        ''', (task["name"], task["description"], task["category"], task["script_path"], task["parameters"]))
    
    conn.commit()
    conn.close()

class TaskDB:
    @staticmethod
    def get_all_tasks() -> List[Dict]:
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM tasks ORDER BY usage_count DESC, name ASC")
        tasks = [dict(row) for row in cursor.fetchall()]
        conn.close()
        return tasks
    
    @staticmethod
    def get_task_by_id(task_id: int) -> Optional[Dict]:
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM tasks WHERE id = ?", (task_id,))
        task = cursor.fetchone()
        conn.close()
        return dict(task) if task else None
    
    @staticmethod
    def increment_usage(task_id: int):
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("UPDATE tasks SET usage_count = usage_count + 1 WHERE id = ?", (task_id,))
        conn.commit()
        conn.close()
    
    @staticmethod
    def toggle_favorite(task_id: int):
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("UPDATE tasks SET is_favorite = NOT is_favorite WHERE id = ?", (task_id,))
        conn.commit()
        conn.close()

class ExecutionDB:
    @staticmethod
    def create_execution(task_id: int) -> int:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO executions (task_id, status, started_at)
            VALUES (?, 'running', ?)
        ''', (task_id, datetime.now()))
        execution_id = cursor.lastrowid
        conn.commit()
        conn.close()
        return execution_id
    
    @staticmethod
    def update_execution(execution_id: int, status: str, output: str = None, error: str = None, execution_time: float = None):
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute('''
            UPDATE executions 
            SET status = ?, output = ?, error = ?, execution_time = ?, completed_at = ?
            WHERE id = ?
        ''', (status, output, error, execution_time, datetime.now(), execution_id))
        conn.commit()
        conn.close()
    
    @staticmethod
    def get_recent_executions(limit: int = 50) -> List[Dict]:
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute('''
            SELECT e.*, t.name as task_name, t.category
            FROM executions e
            JOIN tasks t ON e.task_id = t.id
            ORDER BY e.started_at DESC
            LIMIT ?
        ''', (limit,))
        executions = [dict(row) for row in cursor.fetchall()]
        conn.close()
        return executions

class ResultDB:
    @staticmethod
    def save_result(execution_id: int, result_type: str, result_data: str, file_path: str = None):
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO results (execution_id, result_type, result_data, file_path)
            VALUES (?, ?, ?, ?)
        ''', (execution_id, result_type, result_data, file_path))
        conn.commit()
        conn.close()
    
    @staticmethod
    def get_results_by_execution(execution_id: int) -> List[Dict]:
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM results WHERE execution_id = ?", (execution_id,))
        results = [dict(row) for row in cursor.fetchall()]
        conn.close()
        return results

class ChatDB:
    @staticmethod
    def save_message(message: str, role: str, task_generated: str = None):
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO chat_history (message, role, task_generated)
            VALUES (?, ?, ?)
        ''', (message, role, task_generated))
        conn.commit()
        conn.close()
    
    @staticmethod
    def get_chat_history(limit: int = 100) -> List[Dict]:
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM chat_history ORDER BY created_at DESC LIMIT ?", (limit,))
        messages = [dict(row) for row in cursor.fetchall()]
        conn.close()
        return list(reversed(messages))

if __name__ == "__main__":
    init_database()
    seed_predefined_tasks()
    print("✓ Base de datos inicializada")
    print("✓ 20 tareas predefinidas insertadas")
