// Güvenli köprü: arayüze yalnızca sürüm ve güncelleme işlevlerini açar.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('lime', {
  version: () => ipcRenderer.invoke('app:version'),
  checkUpdate: () => ipcRenderer.invoke('app:check-update'),
  onUpdate: (cb) => ipcRenderer.on('update-status', (_e, s) => cb(s)),
});
