@echo off
chcp 65001 >nul
title المطور عبدول - تشغيل البرنامج
echo جاري تشغيل برنامج المطور عبدول...
where node >nul 2>nul
if errorlevel 1 (
  echo [خطأ] يرجى تثبيت Node.js اولا من https://nodejs.org
  pause
  exit /b 1
)
if not exist node_modules (
  echo جاري تثبيت الحزم المطلوبة لاول مرة...
  call npm install
)
call npm start
