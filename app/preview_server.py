#!/usr/bin/env python3
"""Lightweight auto-reloading static preview server for Vera UI."""
import http.server
import os
import socketserver

ROOT = os.path.dirname(os.path.abspath(__file__))
PORT = 4173

RELOAD_SNIPPET = b"""
<script>
(function(){
  let last = null;
  async function poll(){
    try {
      const r = await fetch('/__mtime', {cache:'no-store'});
      const t = await r.text();
      if (last !== null && t !== last) location.reload();
      last = t;
    } catch (_) {}
  }
  setInterval(poll, 1200);
  poll();
})();
</script>
</body>"""


def latest_mtime():
    newest = 0.0
    for dirpath, _, filenames in os.walk(ROOT):
        for fn in filenames:
            if fn.endswith((".html", ".css", ".js", ".webp", ".png", ".jpg", ".svg")):
                try:
                    m = os.path.getmtime(os.path.join(dirpath, fn))
                    if m > newest:
                        newest = m
                except OSError:
                    pass
    return f"{newest:.3f}"


class PreviewHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        super().end_headers()

    def do_GET(self):
        if self.path == "/favicon.ico":
            self.send_response(204)
            self.end_headers()
            return

        if self.path == "/__mtime":
            payload = latest_mtime().encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/plain")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return

        if self.path in ("/", "/index.html"):
            index_path = os.path.join(ROOT, "index.html")
            with open(index_path, "rb") as f:
                body = f.read()
            if b"</body>" in body:
                body = body.replace(b"</body>", RELOAD_SNIPPET, 1)
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        super().do_GET()

    def log_message(self, format, *args):
        pass


class ReusableTCPServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    with ReusableTCPServer(("127.0.0.1", PORT), PreviewHandler) as httpd:
        print(f"Vera live preview server listening on http://localhost:{PORT}", flush=True)
        httpd.serve_forever()
