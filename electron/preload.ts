import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electron', {
  readFile: (filePath: string) => ipcRenderer.invoke('read-file', filePath),
  platform: process.platform,
  version: process.versions.electron,
});

contextBridge.exposeInMainWorld('app', {
  isDev: process.env.NODE_ENV === 'development',
});
