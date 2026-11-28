@echo off
title HealthGuard - Portal 1: Clinician Hub
cls
echo Starting Portal 1: Clinician Hub on Port 3000...
echo URL: http://localhost:3000
echo.
python -c "import http.server, socketserver; Handler = lambda *args: http.server.SimpleHTTPRequestHandler(*args, directory='.'); socketserver.TCPServer.allow_reuse_address = True; httpd = socketserver.TCPServer(('', 3000), Handler); print('[READY] Clinician Hub on http://localhost:3000/healthguard_app.html'); httpd.serve_forever()"
pause
