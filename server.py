import http.server
import socketserver
import os
import mimetypes
import sys

PORT = 8080
DIRECTORY = "/Users/maou007/human anatomy "

# Ensure correct MIME types
mimetypes.init()
mimetypes.add_type('model/gltf-binary', '.glb')
mimetypes.add_type('model/gltf+json', '.gltf')
mimetypes.add_type('application/wasm', '.wasm')
mimetypes.add_type('application/javascript', '.js')
mimetypes.add_type('text/javascript', '.mjs')
mimetypes.add_type('text/css', '.css')
mimetypes.add_type('text/html', '.html')
mimetypes.add_type('application/json', '.json')

class OptimizedHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        # Enable caching for heavy assets (GLB models, WASM decoders, JS libraries)
        # to eliminate repeated multi-megabyte downloads and drastically accelerate load times.
        if self.path.endswith(('.glb', '.wasm', '.js', '.png', '.jpg', '.jpeg', '.webp')):
            self.send_header('Cache-Control', 'public, max-age=86400, stale-while-revalidate=3600')
        else:
            self.send_header('Cache-Control', 'no-cache, must-revalidate')
            
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', '*')
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def guess_type(self, path):
        ctype = super().guess_type(path)
        if path.endswith('.glb'):
            return 'model/gltf-binary'
        if path.endswith('.wasm'):
            return 'application/wasm'
        if path.endswith('.js'):
            return 'application/javascript'
        return ctype

    def log_message(self, format, *args):
        sys.stdout.write(f"[{self.log_date_time_string()}] {format % args}\n")
        sys.stdout.flush()

socketserver.TCPServer.allow_reuse_address = True
print(f"Starting optimized server at http://localhost:{PORT} from {DIRECTORY}", flush=True)
with socketserver.TCPServer(("", PORT), OptimizedHTTPRequestHandler) as httpd:
    httpd.serve_forever()
