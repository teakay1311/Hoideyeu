const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopSession', {
  load: () => ipcRenderer.invoke('auth:load'),
  save: data => ipcRenderer.invoke('auth:save', data),
});
