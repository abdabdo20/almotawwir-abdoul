'use strict';

const path = require('path');
const fs = require('fs');
const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const {
  IS_WINDOWS,
  scanWindowsSystem,
  applyRepairAction,
  createRestorePoint,
} = require('./systemScanner');

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1080,
    height: 670,
    minWidth: 900,
    minHeight: 580,
    frame: false,
    transparent: true,
    backgroundColor: '#00000000',
    resizable: true,
    center: true,
    title: 'المطور عبدول',
    icon: path.join(__dirname, '..', 'assets', IS_WINDOWS ? 'icon.ico' : 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  mainWindow.loadFile(path.join(__dirname, '..', 'renderer', 'index.html'));
}

ipcMain.handle('window-action', (_event, action) => {
  if (!mainWindow) return;
  if (action === 'minimize') mainWindow.minimize();
  else if (action === 'maximize') {
    if (mainWindow.isMaximized()) mainWindow.unmaximize();
    else mainWindow.maximize();
  } else if (action === 'close') mainWindow.close();
});

ipcMain.handle('scan-system', async () => {
  return await scanWindowsSystem();
});

ipcMain.handle('apply-repair', async (_event, action) => {
  return await applyRepairAction(action);
});

ipcMain.handle('create-restore-point', async () => {
  return await createRestorePoint();
});

ipcMain.handle('export-report', async (_event, payload) => {
  const { canceled, filePath } = await dialog.showSaveDialog(mainWindow, {
    title: 'حفظ تقرير الفحص - المطور عبدول',
    defaultPath: `abdoul-report-${new Date().toISOString().slice(0, 10)}.json`,
    filters: [{ name: 'JSON Report', extensions: ['json'] }],
  });
  if (canceled || !filePath) return { ok: false, canceled: true };
  fs.writeFileSync(filePath, JSON.stringify(payload, null, 2), 'utf8');
  return { ok: true, filePath };
});

ipcMain.handle('get-app-info', () => ({
  name: 'المطور عبدول',
  version: app.getVersion(),
  isWindows: IS_WINDOWS,
  platform: process.platform,
}));

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
