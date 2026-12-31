"""Stream one game document to Chromium without sending it as a DevTools message."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import secrets
from threading import Thread

DOCUMENTS = {"http://localhost/", "http://localhost/new", "http://localhost/index.html"}


def serve_game(page, html, errors=None):
    """Preserve the localhost save origin. Block all other requests."""
    data = html.encode() if isinstance(html, str) else html.read_bytes()
    token = "/" + secrets.token_urlsafe(24)

    class Document(BaseHTTPRequestHandler):
        def do_GET(self):
            if self.path != token:
                return self.send_error(404)
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def log_message(self, *args):
            pass

    server = ThreadingHTTPServer(("127.0.0.1", 0), Document)
    Thread(target=server.serve_forever, args=(0.05,), daemon=True).start()

    def close(*_):
        server.shutdown()
        server.server_close()

    def respond(route):
        request = route.request
        if request.resource_type == "document" and request.url in DOCUMENTS:
            return route.continue_(url=f"http://127.0.0.1:{server.server_port}{token}")
        if errors is not None:
            errors.append(request.url)
        return route.abort()

    page.once("close", close)
    page.route("**/*", respond)
    # Start offline. Enable the loopback connection only after installing
    # the filter. No directory, external origin, or other asset is served.
    page.context.set_offline(False)
