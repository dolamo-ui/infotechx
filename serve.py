# Local preview with clean URLs: python serve.py  ->  http://localhost:8000/home
import http.server, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class H(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        path, _, q = self.path.partition('?')
        q = '?' + q if q else ''
        to = None
        if path in ('/', '/index', '/index.html', '/home.html'): to = '/home'
        elif path.endswith('.html'): to = path[:-5]
        elif path.endswith('/') and os.path.isfile(path.strip('/') + '.html'): to = path.rstrip('/')
        if to:
            self.send_response(302); self.send_header('Location', '/' + to.lstrip('/') + q); self.end_headers()
            return None
        name = path.strip('/')
        if os.path.isfile(name + '.html'): self.path = '/' + name + '.html' + q
        elif not os.path.exists(name):
            body = open('404.html', 'rb').read()
            self.send_response(404); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.end_headers()
            self.wfile.write(body)
            return None
        return super().send_head()

http.server.ThreadingHTTPServer(('127.0.0.1', 8000), H).serve_forever()
