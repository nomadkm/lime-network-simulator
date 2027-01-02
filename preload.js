// Güvenli köprü: arayüze yalnızca sürüm, yakınlaştırma ve güncelleme işlevlerini açar.
const { contextBridge, ipcRenderer, webFrame } = require('electron');

contextBridge.exposeInMainWorld('lime', {
  version: () => ipcRenderer.invoke('app:version'),
  checkUpdate: () => ipcRenderer.invoke('app:check-update'),
  onUpdate: (cb) => ipcRenderer.on('update-status', (_e, s) => cb(s)),
  pending: () => ipcRenderer.invoke('app:pending'),
  notes: (v) => ipcRenderer.invoke('app:notes', v),
  install: () => ipcRenderer.invoke('app:install'),
  setZoom: (f) => { if (typeof f === 'number' && f >= 0.5 && f <= 2) webFrame.setZoomFactor(f); },
});
