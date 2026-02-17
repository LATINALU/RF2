import requests
import time
import json
from pathlib import Path
from typing import Optional, Dict, Any
from dotenv import load_dotenv
import os

load_dotenv()

class APIClient:
    """Cliente HTTP con manejo de errores, retry logic y rate limiting."""
    
    def __init__(self, base_url: str, api_key: Optional[str] = None, max_retries: int = 3):
        self.base_url = base_url.rstrip('/')
        self.api_key = api_key or os.getenv('API_KEY')
        self.max_retries = max_retries
        self.session = requests.Session()
        
        if self.api_key:
            self.session.headers.update({'Authorization': f'Bearer {self.api_key}'})
        
        self.session.headers.update({
            'Content-Type': 'application/json',
            'User-Agent': 'APIClient/1.0'
        })
    
    def _wait_exponential_backoff(self, attempt: int):
        """Espera con backoff exponencial."""
        wait_time = min(2 ** attempt, 60)
        time.sleep(wait_time)
    
    def get(self, endpoint: str, params: Optional[Dict] = None, timeout: int = 30) -> Dict[Any, Any]:
        """
        Realiza una petición GET con retry logic.
        
        Args:
            endpoint: Endpoint de la API (sin base_url)
            params: Parámetros de query
            timeout: Timeout en segundos
            
        Returns:
            Respuesta JSON parseada
        """
        url = f"{self.base_url}/{endpoint.lstrip('/')}"
        
        for attempt in range(self.max_retries):
            try:
                response = self.session.get(url, params=params, timeout=timeout)
                
                if response.status_code == 429:
                    retry_after = int(response.headers.get('Retry-After', 60))
                    print(f"Rate limit alcanzado. Esperando {retry_after} segundos...")
                    time.sleep(retry_after)
                    continue
                
                if response.status_code >= 500:
                    if attempt < self.max_retries - 1:
                        print(f"Error del servidor (5xx). Reintentando... (intento {attempt + 1}/{self.max_retries})")
                        self._wait_exponential_backoff(attempt)
                        continue
                
                response.raise_for_status()
                
                return response.json()
                
            except requests.exceptions.Timeout:
                if attempt < self.max_retries - 1:
                    print(f"Timeout. Reintentando... (intento {attempt + 1}/{self.max_retries})")
                    self._wait_exponential_backoff(attempt)
                else:
                    raise Exception(f"Timeout después de {self.max_retries} intentos")
            
            except requests.exceptions.HTTPError as e:
                if 400 <= response.status_code < 500:
                    raise Exception(f"Error del cliente (4xx): {response.status_code} - {response.text}")
                raise
            
            except requests.exceptions.RequestException as e:
                if attempt < self.max_retries - 1:
                    print(f"Error de red. Reintentando... (intento {attempt + 1}/{self.max_retries})")
                    self._wait_exponential_backoff(attempt)
                else:
                    raise Exception(f"Error de red después de {self.max_retries} intentos: {e}")
        
        raise Exception("Número máximo de reintentos alcanzado")
    
    def post(self, endpoint: str, data: Dict, timeout: int = 30) -> Dict[Any, Any]:
        """Realiza una petición POST con retry logic."""
        url = f"{self.base_url}/{endpoint.lstrip('/')}"
        
        for attempt in range(self.max_retries):
            try:
                response = self.session.post(url, json=data, timeout=timeout)
                
                if response.status_code == 429:
                    retry_after = int(response.headers.get('Retry-After', 60))
                    print(f"Rate limit alcanzado. Esperando {retry_after} segundos...")
                    time.sleep(retry_after)
                    continue
                
                if response.status_code >= 500:
                    if attempt < self.max_retries - 1:
                        print(f"Error del servidor (5xx). Reintentando... (intento {attempt + 1}/{self.max_retries})")
                        self._wait_exponential_backoff(attempt)
                        continue
                
                response.raise_for_status()
                return response.json()
                
            except requests.exceptions.RequestException as e:
                if attempt < self.max_retries - 1:
                    self._wait_exponential_backoff(attempt)
                else:
                    raise
        
        raise Exception("Número máximo de reintentos alcanzado")

def guardar_respuesta(data: Dict, output_path: str):
    """Guarda la respuesta JSON en un archivo."""
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

if __name__ == "__main__":
    base_dir = Path(__file__).parent.parent
    tmp_dir = base_dir / ".tmp"
    tmp_dir.mkdir(exist_ok=True)
    
    api_url = os.getenv('API_BASE_URL', 'https://api.example.com')
    
    client = APIClient(base_url=api_url)
    
    print(f"Realizando petición a {api_url}...")
    
    try:
        response = client.get('endpoint/ejemplo')
        
        output_file = tmp_dir / "api_response.json"
        guardar_respuesta(response, str(output_file))
        
        print(f"✓ Respuesta guardada en {output_file}")
        
    except Exception as e:
        print(f"✗ Error: {e}")
        exit(1)
