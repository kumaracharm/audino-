@echo off
title HealthGuard - Portal 3: Chaos Console
cls
echo Starting Portal 3: Chaos Console on Port 3002...
echo URL: http://localhost:3002
echo.
python -c "import http.server, socketserver; Handler = lambda *args: http.server.SimpleHTTPRequestHandler(*args, directory='.'); socketserver.TCPServer.allow_reuse_address = True; httpd = socketserver.TCPServer(('', 3002), Handler); print('[READY] Chaos Console on http://localhost:3002/chaos_monkey.html'); httpd.serve_forever()"
pause
