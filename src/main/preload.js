const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods ที่ renderer สามารถใช้ได้
contextBridge.exposeInMainWorld('electronAPI', {
  // ตัวอย่าง: ส่งข้อความไปยัง main process
  send: (channel, data) => {
    const validChannels = ['toMain'];
    if (validChannels.includes(channel)) {
      ipcRenderer.send(channel, data);
    }
  },
  // รับข้อความจาก main process
  receive: (channel, func) => {
    const validChannels = ['fromMain'];
    if (validChannels.includes(channel)) {
      ipcRenderer.on(channel, (event, ...args) => func(...args));
    }
  }
});
