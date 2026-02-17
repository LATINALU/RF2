# Directiva: Procesamiento de Datos

## Objetivo
Procesar un archivo CSV de entrada, limpiar los datos, aplicar transformaciones y generar un reporte.

## Entradas
- Archivo CSV en `.tmp/input_data.csv`
- Columnas esperadas: `id`, `nombre`, `email`, `fecha`, `valor`

## Herramientas/Scripts a Usar
- `ejecucion/procesar_csv.py` - Script principal de procesamiento
- `ejecucion/validar_datos.py` - Validación de datos de entrada

## Proceso
1. Validar que el archivo de entrada existe y tiene el formato correcto
2. Limpiar datos:
   - Eliminar filas duplicadas basadas en `id`
   - Normalizar emails a minúsculas
   - Validar formato de fechas
3. Aplicar transformaciones:
   - Calcular estadísticas agregadas
   - Filtrar valores fuera de rango
4. Generar salida en Google Sheets o archivo CSV limpio

## Salidas
- Archivo procesado: `.tmp/output_data.csv`
- Reporte de estadísticas: `.tmp/reporte.txt`
- Google Sheet con resultados (entregable final)

## Casos Límite y Consideraciones
- **Archivo vacío**: Retornar error descriptivo
- **Columnas faltantes**: Validar estructura antes de procesar
- **Valores nulos**: Decidir estrategia (eliminar fila, valor por defecto, etc.)
- **Tamaño de archivo**: Para archivos >100MB, procesar en chunks
- **Encoding**: Intentar UTF-8 primero, luego latin-1 si falla

## Errores Comunes
- `FileNotFoundError`: Verificar que el archivo existe en `.tmp/`
- `pandas.errors.ParserError`: Revisar delimitador del CSV (`,` vs `;`)
- `KeyError`: Columna esperada no existe en el archivo

## Tiempo Estimado
- Archivos pequeños (<1000 filas): 5-10 segundos
- Archivos medianos (1000-10000 filas): 30-60 segundos
- Archivos grandes (>10000 filas): 2-5 minutos

## Notas de Aprendizaje
_Esta sección se actualiza conforme se descubren nuevos casos límite o mejoras_
