'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('abdoulAPI', {
  isElectron: true,
  windowAction: (action) => ipcRenderer.invoke('window-action', action),
  scanSystem: () => ipcRenderer.invoke('scan-system'),
  applyRepair: (action) => ipcRenderer.invoke('apply-repair', action),
  createRestorePoint: () => ipcRenderer.invoke('create-restore-point'),
  exportReport: (payload) => ipcRenderer.invoke('export-report', payload),
  getAppInfo: () => ipcRenderer.invoke('get-app-info'),
});
