@echo off
chcp 65001 >nul
title المطور عبدول - بناء ملف EXE
echo ==========================================
echo   بناء النسخة التنفيذية لبرنامج المطور عبدول
echo ==========================================
where node >nul 2>nul
if errorlevel 1 (
  echo [خطأ] يرجى تثبيت Node.js اولا من https://nodejs.org
  pause
  exit /b 1
)
if not exist node_modules (
  echo جاري تثبيت الاعتماديات...
  call npm install
)
echo جاري انشاء ملف التثبيت ونسخة Portable داخل مجلد dist...
call npm run build:win
echo.
echo تم البناء بنجاح! ستجد ملفات EXE داخل مجلد dist
pause
