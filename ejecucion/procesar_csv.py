import pandas as pd
import os
from pathlib import Path
from datetime import datetime

def procesar_csv(input_path: str, output_path: str) -> dict:
    """
    Procesa un archivo CSV: limpia datos, aplica transformaciones y genera reporte.
    
    Args:
        input_path: Ruta al archivo CSV de entrada
        output_path: Ruta donde guardar el CSV procesado
        
    Returns:
        dict con estadísticas del procesamiento
    """
    try:
        df = pd.read_csv(input_path)
        
        filas_iniciales = len(df)
        
        columnas_requeridas = ['id', 'nombre', 'email', 'fecha', 'valor']
        for col in columnas_requeridas:
            if col not in df.columns:
                raise ValueError(f"Columna requerida '{col}' no encontrada en el archivo")
        
        df = df.drop_duplicates(subset=['id'], keep='first')
        
        df['email'] = df['email'].str.lower().str.strip()
        
        df['fecha'] = pd.to_datetime(df['fecha'], errors='coerce')
        
        df = df.dropna(subset=['id', 'email'])
        
        filas_finales = len(df)
        filas_eliminadas = filas_iniciales - filas_finales
        
        df.to_csv(output_path, index=False)
        
        estadisticas = {
            'filas_iniciales': filas_iniciales,
            'filas_finales': filas_finales,
            'filas_eliminadas': filas_eliminadas,
            'valor_promedio': df['valor'].mean() if 'valor' in df.columns else None,
            'valor_min': df['valor'].min() if 'valor' in df.columns else None,
            'valor_max': df['valor'].max() if 'valor' in df.columns else None,
        }
        
        return estadisticas
        
    except FileNotFoundError:
        raise FileNotFoundError(f"Archivo no encontrado: {input_path}")
    except pd.errors.ParserError as e:
        raise ValueError(f"Error al parsear CSV: {e}")
    except Exception as e:
        raise Exception(f"Error inesperado durante el procesamiento: {e}")

def generar_reporte(estadisticas: dict, output_path: str):
    """Genera un archivo de texto con el reporte de estadísticas."""
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write("=== REPORTE DE PROCESAMIENTO ===\n\n")
        f.write(f"Fecha: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n\n")
        f.write(f"Filas iniciales: {estadisticas['filas_iniciales']}\n")
        f.write(f"Filas finales: {estadisticas['filas_finales']}\n")
        f.write(f"Filas eliminadas: {estadisticas['filas_eliminadas']}\n\n")
        
        if estadisticas['valor_promedio'] is not None:
            f.write("=== ESTADÍSTICAS DE VALORES ===\n")
            f.write(f"Promedio: {estadisticas['valor_promedio']:.2f}\n")
            f.write(f"Mínimo: {estadisticas['valor_min']:.2f}\n")
            f.write(f"Máximo: {estadisticas['valor_max']:.2f}\n")

if __name__ == "__main__":
    base_dir = Path(__file__).parent.parent
    tmp_dir = base_dir / ".tmp"
    tmp_dir.mkdir(exist_ok=True)
    
    input_file = tmp_dir / "input_data.csv"
    output_file = tmp_dir / "output_data.csv"
    reporte_file = tmp_dir / "reporte.txt"
    
    if not input_file.exists():
        print(f"Error: Archivo de entrada no encontrado en {input_file}")
        exit(1)
    
    print("Procesando archivo CSV...")
    stats = procesar_csv(str(input_file), str(output_file))
    
    print("Generando reporte...")
    generar_reporte(stats, str(reporte_file))
    
    print(f"\n✓ Procesamiento completado")
    print(f"  - Archivo procesado: {output_file}")
    print(f"  - Reporte: {reporte_file}")
    print(f"  - Filas procesadas: {stats['filas_finales']}/{stats['filas_iniciales']}")
