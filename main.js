const { app, BrowserWindow, Menu, shell, dialog, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
let autoUpdater = null;
try { autoUpdater = require('electron-updater').autoUpdater; } catch (e) {}
let win = null;

// Portable sürüm kendini güncelleyemez; yalnızca kurulumlu (Setup) sürüm güncellenir.
const canUpdate = () => !!autoUpdater && app.isPackaged && !process.env.PORTABLE_EXECUTABLE_FILE;
const notify = (s) => { if (win && !win.isDestroyed()) win.webContents.send('update-status', s); };

function setupUpdates() {
  if (!canUpdate()) return;
  const tr = app.getLocale().startsWith('tr');
  const baseTitle = win.getTitle();
  // Güncelleme günlüğü: %APPDATA%\lime-network-simulator\update.log
  const logFile = path.join(app.getPath('userData'), 'update.log');
  const log = (m) => { try { fs.appendFileSync(logFile, new Date().toISOString() + ' ' + m + '\n'); } catch (e) {} };
  const msg = (e) => (e && e.message ? e.message : String(e));
  autoUpdater.autoDownload = true;
  log('Sürüm ' + app.getVersion() + ' güncelleme denetimi başlıyor');
  autoUpdater.on('checking-for-update', () => log('Denetleniyor'));
  autoUpdater.on('update-available', (i) => {
    log('Yeni sürüm bulundu: ' + i.version);
    notify({ status: 'available', version: i.version });
    win.setTitle(baseTitle + (tr ? ' — Yeni sürüm ' + i.version + ' indiriliyor...' : ' — Downloading ' + i.version + '...'));
  });
  autoUpdater.on('update-not-available', (i) => log('Güncel; bulunan sürüm: ' + i.version));
  autoUpdater.on('download-progress', (p) => {
    log('İndiriliyor %' + Math.round(p.percent));
    notify({ status: 'downloading', percent: p.percent });
    win.setProgressBar(p.percent / 100);
    win.setTitle(baseTitle + (tr ? ' — Güncelleme indiriliyor %' : ' — Downloading update ') + Math.round(p.percent) + (tr ? '' : '%'));
  });
  autoUpdater.on('update-downloaded', (info) => {
    win.setProgressBar(-1);
    win.setTitle(baseTitle);
    notify({ status: 'downloaded', version: info.version });
    dialog.showMessageBox(win, {
      type: 'info',
      buttons: tr ? ['Yeniden başlat', 'Sonra'] : ['Restart', 'Later'],
      defaultId: 0,
      title: tr ? 'Güncelleme' : 'Update',
      message: tr ? `Lime Network Simulator ${info.version} indirildi.` : `Lime Network Simulator ${info.version} has been downloaded.`,
      detail: tr ? 'Şimdi yeniden başlatıp kurmak ister misiniz?' : 'Restart now to install the update?'
    }).then((r) => { if (r.response === 0) autoUpdater.quitAndInstall(); });
  });
  autoUpdater.on('error', (e) => {
    win.setProgressBar(-1);
    win.setTitle(baseTitle);
    log('HATA: ' + msg(e));
    notify({ status: 'error', message: msg(e) });
  });
  autoUpdater.checkForUpdates().catch((e) => log('HATA: ' + msg(e)));
}

ipcMain.handle('app:version', () => app.getVersion());
ipcMain.handle('app:check-update', async () => {
  if (!canUpdate()) return { status: 'unavailable' };
  try {
    const r = await autoUpdater.checkForUpdates();
    if (r && r.isUpdateAvailable) return { status: 'available', version: r.updateInfo.version };
    return { status: 'latest' };
  } catch (e) {
    return { status: 'error', message: e && e.message ? e.message : String(e) };
  }
});

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({
    width: 1366, height: 820, backgroundColor: '#12161c', title: 'Lime Network Simulator',
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) { e.preventDefault(); shell.openExternal(url); } });
  // Geliştirici araçları: F12 veya Ctrl+Shift+I (uygulama menüsü kapalı olduğu için elle bağlandı)
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F12' || (input.control && input.shift && input.key.toLowerCase() === 'i')) {
      win.webContents.toggleDevTools();
      e.preventDefault();
    }
  });
  win.loadFile('index.html');
  setupUpdates();
});
app.on('window-all-closed', () => app.quit());
