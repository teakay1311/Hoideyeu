const { app, BrowserWindow, ipcMain, net, protocol, safeStorage, session } = require('electron');
const path = require('node:path');
const fs = require('node:fs/promises');
const { pathToFileURL } = require('node:url');

const scheme = 'hoideyeu';
const appUrl = `${scheme}://app/`;
const webRoot = path.join(__dirname, '..', 'dist');
let mainWindow;

protocol.registerSchemesAsPrivileged([
  { scheme, privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true } },
]);

function isAppUrl(url) {
  return url.protocol === `${scheme}:` && url.host === 'app' && !url.username && !url.password;
}

function openWindow() {
  if (!mainWindow) {
    mainWindow = new BrowserWindow({
      width: 1280,
      height: 900,
      minWidth: 380,
      minHeight: 500,
      webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, preload: path.join(__dirname, 'preload.cjs') },
    });
    mainWindow.webContents.on('will-navigate', event => event.preventDefault());
    mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    mainWindow.on('closed', () => { mainWindow = undefined; });
    void mainWindow.loadURL(appUrl);
  }
  mainWindow.show();
}

function sessionFile(event) {
  const senderUrl = URL.parse(event.senderFrame?.url ?? '');
  if (event.sender !== mainWindow?.webContents || !senderUrl || !isAppUrl(senderUrl) || !safeStorage.isEncryptionAvailable()) {
    throw new Error('Không thể sử dụng kho phiên đăng nhập.');
  }
  return path.join(app.getPath('userData'), 'firebase-session.enc');
}

ipcMain.handle('auth:load', async event => {
  const file = sessionFile(event);
  try { return safeStorage.decryptString(await fs.readFile(file)); }
  catch (error) { if (error.code === 'ENOENT') return null; throw error; }
});

ipcMain.handle('auth:save', async (event, data) => {
  const file = sessionFile(event);
  if (data === null) return fs.rm(file, { force: true });
  if (typeof data !== 'string' || data.length > 16384) throw new Error('Phiên đăng nhập không hợp lệ.');
  const temporary = `${file}.tmp`;
  await fs.writeFile(temporary, safeStorage.encryptString(data), { mode: 0o600 });
  await fs.rename(temporary, file);
});

app.whenReady().then(() => {
  protocol.handle(scheme, request => {
    const url = new URL(request.url);
    if (!isAppUrl(url)) return new Response(null, { status: 404 });

    const pathname = decodeURIComponent(url.pathname);
    const filePath = path.resolve(webRoot, `.${pathname === '/' ? '/index.html' : pathname}`);
    if (!filePath.startsWith(`${webRoot}${path.sep}`)) return new Response(null, { status: 404 });
    return net.fetch(pathToFileURL(filePath).href);
  });

  session.defaultSession.setPermissionCheckHandler(() => false);
  session.defaultSession.setPermissionRequestHandler((_webContents, _permission, callback) => callback(false));
  openWindow();
  app.on('activate', () => openWindow());
});
