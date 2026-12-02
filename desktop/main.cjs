const { app, BrowserWindow, net, protocol, session } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const scheme = 'hoideyeu';
const appUrl = `${scheme}://app/`;
const webRoot = path.join(__dirname, '..', 'dist');
let mainWindow;
let pendingUrl;
let isProtocolReady = false;

protocol.registerSchemesAsPrivileged([
  { scheme, privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true } },
]);

function isAppUrl(url) {
  return url.protocol === `${scheme}:` && url.host === 'app' && !url.username && !url.password;
}

function openWindow(url) {
  if (!mainWindow) {
    mainWindow = new BrowserWindow({
      width: 1280,
      height: 900,
      minWidth: 380,
      minHeight: 500,
      webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false },
    });
    mainWindow.webContents.on('will-navigate', event => event.preventDefault());
    mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    mainWindow.on('closed', () => { mainWindow = undefined; });
    void mainWindow.loadURL(url ?? appUrl);
  } else if (url) {
    void mainWindow.loadURL(url);
  }
  mainWindow.show();
}

app.on('open-url', (event, value) => {
  event.preventDefault();
  const url = URL.parse(value);
  if (!url || !isAppUrl(url) || url.pathname !== '/') return;
  const isConfirmation = url.searchParams.get('email_confirmed') === '1';
  const isRecovery = url.searchParams.get('reset_password') === '1';
  if (!(isConfirmation || isRecovery) || !url.searchParams.has('code')) return;

  if (isProtocolReady) openWindow(url.toString());
  else pendingUrl = url.toString();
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
  isProtocolReady = true;
  openWindow(pendingUrl);
  pendingUrl = undefined;
  app.on('activate', () => openWindow());
});
