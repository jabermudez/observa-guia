from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Lock

STATE = Path("/var/lib/observa-app")
counts = {"200": 0, "503": 0}
lock = Lock()

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/metrics":
            with lock:
                values = counts.copy()
            text = "# HELP lab_requests_total Solicitudes al servicio web.\n"
            text += "# TYPE lab_requests_total counter\n"
            for status, count in values.items():
                text += f'lab_requests_total{{status="{status}"}} {count}\n'
            body = text.encode("utf-8")
            status = 200
            content_type = "text/plain; version=0.0.4; charset=utf-8"
        else:
            status = 503 if (STATE / "fallo").exists() else 200
            with lock:
                counts[str(status)] += 1
            body = b"ERROR simulado\n" if status == 503 else b"Servicio disponible\n"
            content_type = "text/plain; charset=utf-8"
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, fmt, *args):
        pass

if __name__ == "__main__":
    ThreadingHTTPServer(("127.0.0.1", 8000), Handler).serve_forever()
