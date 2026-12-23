@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Gerador de Banners: abrindo em http://localhost:8080
echo (deixe esta janela aberta enquanto estiver usando; feche para encerrar)
start "" http://localhost:8080
python -m http.server 8080
