@echo off
rem Rebuilds both PDFs from content.js using Microsoft Edge or Chrome.
setlocal
cd /d "%~dp0"
set "B=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%B%" set "B=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if not exist "%B%" set "B=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not exist "%B%" (echo Microsoft Edge or Chrome was not found. & pause & exit /b 1)
if not exist pdf mkdir pdf
set "T=%TEMP%\site-pdf-profile"
start "" /wait "%B%" --headless=new --disable-gpu --user-data-dir="%T%" --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="%CD%\pdf\Abdullah_Elgebaly_CV.pdf" "%CD%\cv.html"
start "" /wait "%B%" --headless=new --disable-gpu --user-data-dir="%T%" --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="%CD%\pdf\Abdullah_Elgebaly_Portfolio.pdf" "%CD%\portfolio.html"
echo Done. Your PDFs are in the pdf folder.
start "" "%CD%\pdf"
pause
