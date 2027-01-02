const { app, BrowserWindow, Menu, shell, ipcMain, net } = require('electron');
const path = require('path');
const fs = require('fs');
let autoUpdater = null;
try { autoUpdater = require('electron-updater').autoUpdater; } catch (e) {}
let win = null;

// Portable sürüm kendini güncelleyemez; yalnızca kurulumlu (Setup) sürüm güncellenir.
const canUpdate = () => !!autoUpdater && app.isPackaged && !process.env.PORTABLE_EXECUTABLE_FILE;
const notify = (s) => { if (win && !win.isDestroyed()) win.webContents.send('update-status', s); };

let pending = null;
// Sürüm notlarının Markdown metni GitHub'dan alınır.
async function releaseNotes(version) {
  if (!/^\d+\.\d+\.\d+$/.test(String(version))) return '';
  try {
    const r = await net.fetch('https://api.github.com/repos/nomadkm/lime-network-simulator/releases/tags/v' + version, { headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'lime-network-simulator' } });
    return r.ok ? (await r.json()).body || '' : '';
  } catch (e) { return ''; }
}
ipcMain.handle('app:notes', (_e, v) => releaseNotes(v));
ipcMain.handle('app:pending', () => pending);
ipcMain.handle('app:install', () => { if (pending) autoUpdater.quitAndInstall(); });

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
  autoUpdater.on('update-downloaded', async (info) => {
    win.setProgressBar(-1);
    win.setTitle(baseTitle);
    log('İndirildi: ' + info.version);
    // Pencere uygulamanın içinde gösterilir (sürüm notlarıyla).
    pending = { status: 'downloaded', version: info.version, notes: (await releaseNotes(info.version)) || String(info.releaseNotes || '') };
    notify(pending);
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
