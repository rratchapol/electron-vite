# Electron + Vite - Desktop App โหลด URL จาก Web ที่ Deploy แล้ว

## โครงสร้างโปรเจค (Project Structure)

```
themplate/
├── src/
│   ├── main/
│   │   ├── index.js          # Main process (โหลด URL)
│   │   └── preload.js        # Preload script (ถ้าต้องการ)
│   └── renderer/
│       └── index.html        # HTML (ถ้าต้องการ local fallback)
├── resources/
│   └── icon.png              # App icon
├── package.json
├── vite.config.js            # Vite config สำหรับ renderer
└── electron-builder.json5    # Build configuration
```

---

## 1. ติดตั้ง Dependencies

```bash
npm init -y
npm install electron electron-builder
npm install -D vite electron-vite
```

---

## 2. package.json

```json
{
  "name": "themplate-desktop",
  "version": "1.0.0",
  "main": "dist-electron/main/index.js",
  "description": "Desktop app wrapper for web application",
  "author": "Your Name",
  "scripts": {
    "dev": "electron-vite dev",
    "build": "electron-vite build",
    "preview": "electron-vite preview",
    "build:win": "npm run build && electron-builder --win",
    "build:mac": "npm run build && electron-builder --mac",
    "build:linux": "npm run build && electron-builder --linux"
  },
  "dependencies": {
    "electron-updater": "^6.1.4"
  },
  "devDependencies": {
    "electron": "^28.0.0",
    "electron-builder": "^24.9.1",
    "electron-vite": "^2.0.0",
    "vite": "^5.0.0"
  }
}
```

---

## 3. src/main/index.js (Main Process - โหลด URL)

```javascript
const { app, BrowserWindow } = require('electron');
const path = require('path');

// URL ของ Web ที่ Deploy แล้ว
const WEB_URL = 'https://your-deployed-app.com';

// สร้างหน้าต่างแอป
function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: true
    },
    // ปรับแต่งหน้าต่าง
    titleBarStyle: 'default',
    autoHideMenuBar: false, // ซ่อน menu bar (ถ้าต้องการ)
    icon: path.join(__dirname, '../../resources/icon.png')
  });

  // โหลด URL จาก Web ที่ Deploy แล้ว
  mainWindow.loadURL(WEB_URL);

  // เปิด DevTools (สำหรับ development)
  if (!app.isPackaged) {
    mainWindow.webContents.openDevTools();
  }

  // จัดการ external links (เปิดใน browser)
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    require('electron').shell.openExternal(url);
    return { action: 'deny' };
  });
}

// เมื่อ Electron พร้อม
app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// ปิดแอปเมื่อหน้าต่างทั้งหมดถูกปิด (ยกเว้น macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
```

---

## 4. src/main/preload.js (Preload Script)

```javascript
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
```

---

## 5. electron.vite.config.js (Vite Configuration)

```javascript
import { defineConfig } from 'electron-vite';
import { resolve } from 'path';

export default defineConfig({
  main: {
    build: {
      rollupOptions: {
        input: {
          index: resolve(__dirname, 'src/main/index.js')
        }
      }
    }
  },
  preload: {
    build: {
      rollupOptions: {
        input: {
          preload: resolve(__dirname, 'src/main/preload.js')
        }
      }
    }
  },
  renderer: {
    build: {
      rollupOptions: {
        input: {
          index: resolve(__dirname, 'src/renderer/index.html')
        }
      }
    }
  }
});
```

---

## 6. electron-builder.json5 (Build Configuration)

```json5
{
  appId: 'com.yourcompany.themplate',
  productName: 'Themplate Desktop',
  directories: {
    output: 'release/${version}'
  },
  files: [
    'dist-electron',
    'dist'
  ],
  win: {
    target: [
      {
        target: 'nsis',
        arch: ['x64']
      }
    ],
    icon: 'resources/icon.png'
  },
  nsis: {
    oneClick: false,
    allowToChangeInstallationDirectory: true,
    createDesktopShortcut: true,
    createStartMenuShortcut: true
  },
  mac: {
    target: ['dmg'],
    icon: 'resources/icon.png'
  },
  linux: {
    target: ['AppImage'],
    icon: 'resources/icon.png',
    category: 'Utility'
  }
}
```

---

## 7. src/renderer/index.html (Optional - Local Fallback)

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Loading...</title>
  <style>
    body {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      margin: 0;
      font-family: Arial, sans-serif;
      background: #f0f0f0;
    }
  </style>
</head>
<body>
  <h2>Loading application...</h2>
</body>
</html>
```

---

## วิธีใช้งาน (How to Use)

### Development Mode
```bash
# แก้ไข URL ใน src/main/index.js
const WEB_URL = 'https://your-deployed-app.com';

# รัน dev mode
npm run dev
```

### Build สำหรับ Production

```bash
# Build สำหรับ Windows
npm run build:win

# Build สำหรับ macOS
npm run build:mac

# Build สำหรับ Linux
npm run build:linux
```

---

## คุณสมบัติเพิ่มเติม (Advanced Features)

### 1. เพิ่ม Loading Screen

```javascript
// ใน src/main/index.js
let loadingWindow;

function createLoadingWindow() {
  loadingWindow = new BrowserWindow({
    width: 400,
    height: 300,
    frame: false,
    transparent: true,
    alwaysOnTop: true
  });
  loadingWindow.loadFile('loading.html');
}

function createWindow() {
  createLoadingWindow();
  
  const mainWindow = new BrowserWindow({
    show: false, // ไม่แสดงจนกว่าจะโหลดเสร็จ
    // ... config อื่นๆ
  });

  mainWindow.loadURL(WEB_URL);

  mainWindow.once('ready-to-show', () => {
    loadingWindow.close();
    mainWindow.show();
  });
}
```

### 2. จัดการ Offline Mode

```javascript
mainWindow.webContents.on('did-fail-load', () => {
  mainWindow.loadFile(path.join(__dirname, '../renderer/offline.html'));
});
```

### 3. Auto Update

```javascript
const { autoUpdater } = require('electron-updater');

app.whenReady().then(() => {
  createWindow();
  
  // Check for updates
  autoUpdater.checkForUpdatesAndNotify();
});
```

### 4. Custom Menu Bar

```javascript
const { Menu } = require('electron');

const template = [
  {
    label: 'File',
    submenu: [
      { role: 'quit' }
    ]
  },
  {
    label: 'View',
    submenu: [
      { role: 'reload' },
      { role: 'toggleDevTools' },
      { type: 'separator' },
      { role: 'resetZoom' },
      { role: 'zoomIn' },
      { role: 'zoomOut' }
    ]
  }
];

const menu = Menu.buildFromTemplate(template);
Menu.setApplicationMenu(menu);
```

---

## การตั้งค่า URL ต่างๆ

```javascript
// Development vs Production
const WEB_URL = app.isPackaged 
  ? 'https://your-production-app.com'
  : 'http://localhost:3000';

// หรือใช้ environment variables
const WEB_URL = process.env.APP_URL || 'https://your-app.com';
```

---

## ไฟล์ที่ต้องสร้าง (Required Files Checklist)

- ✅ `src/main/index.js` - Main process
- ✅ `src/main/preload.js` - Preload script
- ✅ `package.json` - Dependencies และ scripts
- ✅ `electron.vite.config.js` - Vite configuration
- ✅ `electron-builder.json5` - Build configuration
- ⚪ `resources/icon.png` - App icon (optional)
- ⚪ `src/renderer/index.html` - Local fallback (optional)

---

## Tips

1. **ใช้ HTTPS**: URL ของ web ควรใช้ HTTPS เพื่อความปลอดภัย
2. **Icon**: เตรียม icon ขนาด 512x512 px (PNG format)
3. **Security**: ตั้งค่า `nodeIntegration: false` และ `contextIsolation: true` เสมอ
4. **Auto Update**: ใช้ `electron-updater` สำหรับ auto-update feature
5. **Code Signing**: สำหรับ production ควรทำ code signing (Windows & macOS)

---

## ตัวอย่างการใช้งาน Environment Variables

สร้างไฟล์ `.env`:
```env
APP_URL=https://your-deployed-app.com
APP_NAME=Themplate Desktop
```

ใช้ใน `index.js`:
```javascript
require('dotenv').config();
const WEB_URL = process.env.APP_URL;
```
