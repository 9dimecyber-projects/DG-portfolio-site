#!/usr/bin/env python3
"""
Development server that applies the SAME response headers as production.

Plain `python -m http.server` does not read vercel.json, so the Content-Security
Policy is absent locally. That means a CSP violation — an inline style, a
third-party script — passes local review and only breaks once deployed.
Reading the real header config here closes that gap: if it works in dev, it works live.
"""
import http.server, json, socketserver, sys, pathlib

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 3000
ROOT = pathlib.Path(__file__).parent

cfg = json.loads((ROOT / "vercel.json").read_text())
HEADERS = []
for rule in cfg.get("headers", []):
    if rule.get("source") == "/(.*)":
        HEADERS = [(h["key"], h["value"]) for h in rule["headers"]]

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        for k, v in HEADERS:
            # HSTS on plain-HTTP localhost would poison the browser for localhost:*
            if k.lower() == "strict-transport-security":
                continue
            self.send_header(k, v)
        super().end_headers()

    def log_message(self, fmt, *args):
        pass  # quiet

socketserver.TCPServer.allow_request_reuse = True
class Server(socketserver.TCPServer):
    allow_reuse_address = True

with Server(("0.0.0.0", PORT), Handler) as httpd:
    print(f"  Applying {len(HEADERS)} production headers (HSTS skipped on http://)")
    print(f"  Serving {ROOT.name} on port {PORT}\n")
    httpd.serve_forever()
