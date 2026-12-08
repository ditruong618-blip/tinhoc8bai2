@echo off
chcp 65001 >nul
title Tin hoc 8 - Bai 2: Thong tin trong moi truong so (Localhost)
echo ============================================================
echo   TIN HOC 8 - BAI 2: THONG TIN TRONG MOI TRUONG SO
echo   Bo sach Ket noi tri thuc voi cuoc song
echo   Dang khoi dong may chu tai http://localhost:8080
echo   Nhan Ctrl+C de dung may chu khi ket thuc buoi hoc.
echo ============================================================
start "" "http://localhost:8080"
python -m http.server 8080
pause
