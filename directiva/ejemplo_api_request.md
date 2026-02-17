# Directiva: Consulta a API Externa

## Objetivo
Realizar consultas a una API externa, manejar autenticación, rate limits y errores de red.

## Entradas
- API endpoint URL (configurado en `.env`)
- API key (almacenada en `.env` como `API_KEY`)
- Parámetros de consulta (según necesidad)

## Herramientas/Scripts a Usar
- `ejecucion/api_client.py` - Cliente HTTP con manejo de errores
- `ejecucion/rate_limiter.py` - Control de tasa de peticiones

## Proceso
1. Cargar credenciales desde `.env`
2. Construir request con headers apropiados
3. Implementar retry logic con backoff exponencial
4. Parsear respuesta JSON
5. Guardar resultados en `.tmp/api_response.json`

## Salidas
- Datos JSON en `.tmp/api_response.json`
- Log de peticiones en `.tmp/api_log.txt`
- Entregable final procesado (Google Sheet, reporte, etc.)

## Casos Límite y Consideraciones
- **Rate limiting**: Respetar límites de la API (ej: 100 requests/minuto)
- **Timeout**: Configurar timeout de 30 segundos
- **Errores 5xx**: Reintentar hasta 3 veces con backoff exponencial
- **Errores 4xx**: No reintentar, loggear y reportar al usuario
- **Respuestas grandes**: Usar paginación si está disponible
- **Credenciales inválidas**: Validar antes de hacer múltiples requests

## Errores Comunes
- `requests.exceptions.Timeout`: Incrementar timeout o verificar conexión
- `requests.exceptions.HTTPError 429`: Rate limit excedido, esperar y reintentar
- `KeyError` en respuesta: API cambió formato, actualizar parser
- `JSONDecodeError`: Respuesta no es JSON válido, revisar endpoint

## Tiempo Estimado
- Request único: 1-3 segundos
- Batch de 100 requests: 2-5 minutos (dependiendo de rate limits)

## Notas de Aprendizaje
_Actualizar con límites específicos de la API, endpoints útiles, etc._
