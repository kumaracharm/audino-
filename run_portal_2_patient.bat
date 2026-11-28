@echo off
title HealthGuard - Portal 2: Patient Portal
cls
echo Starting Portal 2: Patient Portal on Port 3001...
echo URL: http://localhost:3001
echo.
python -c "import http.server, socketserver; Handler = lambda *args: http.server.SimpleHTTPRequestHandler(*args, directory='.'); socketserver.TCPServer.allow_reuse_address = True; httpd = socketserver.TCPServer(('', 3001), Handler); print('[READY] Patient Portal on http://localhost:3001/patient_checkin.html'); httpd.serve_forever()"
pause
