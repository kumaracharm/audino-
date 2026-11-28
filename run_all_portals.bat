@echo off
title HealthGuard: 3 Isolated Local Portals
cls
echo ======================================================================
echo   HEALTHGUARD: 3 ISOLATED ZERO-COLLISION LOCAL PORTALS
echo ======================================================================
echo.
echo   Port 3000: Clinician Hub       (http://localhost:3000)
echo   Port 3001: Patient Portal      (http://localhost:3001)
echo   Port 3002: Chaos Console       (http://localhost:3002)
echo.
echo   Starting multi-threaded portal server...
python serve_portals.py
pause
