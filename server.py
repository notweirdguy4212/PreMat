#!/usr/bin/env python3
"""Serve the PreMat source tree and expose public assets at their browser paths."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent
PUBLIC = (ROOT / "public").resolve()


class PreMatHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path: str) -> str:
        request_path = unquote(urlsplit(path).path)
        if request_path == "/favicon.svg":
            return str(PUBLIC / "favicon.svg")
        if request_path.startswith("/assets/"):
            relative = Path(request_path.removeprefix("/assets/"))
            target = (PUBLIC / "assets" / relative).resolve()
            if target.is_relative_to(PUBLIC / "assets"):
                return str(target)
            return str(PUBLIC / "assets" / "__missing__")
        target = (ROOT / request_path.lstrip("/")).resolve()
        if target.is_relative_to(ROOT):
            return str(target)
        return str(ROOT / "__missing__")


def main() -> None:
    address = ("127.0.0.1", 4173)
    server = ThreadingHTTPServer(address, PreMatHandler)
    print(f"PreMat is serving at http://{address[0]}:{address[1]}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
