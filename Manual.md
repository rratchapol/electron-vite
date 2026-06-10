# คู่มือการปรับแต่ง UI Desktop App (Electron)

คู่มือนี้จะสอนวิธีปรับแต่ง UI ของ Desktop App ที่สร้างด้วย Electron + Vite

---

## 📁 ไฟล์ที่ต้องแก้ไข

ส่วนใหญ่จะแก้ไขที่: **`src/main/index.js`**

---

## 🖼️ 1. ปรับขนาดหน้าต่าง (Window Size)

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200,        // ความกว้าง (px)
    height: 800,        // ความสูง (px)
    minWidth: 800,      // ความกว้างต่ำสุด
    minHeight: 600,     // ความสูงต่ำสุด
    maxWidth: 1920,     // ความกว้างสูงสุด
    maxHeight: 1080,    // ความสูงสูงสุด
    // ... config อื่นๆ
  });
}
```

### ตัวอย่างขนาดที่แนะนำ:
- **Small**: 800x600
- **Medium**: 1200x800
- **Large**: 1440x900
- **Fullscreen**: 1920x1080

---

## 🎨 2. ซ่อน Menu Bar

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    autoHideMenuBar: true,  // ซ่อน menu bar (กด Alt เพื่อแสดง)
    // หรือ
    frame: false,           // ซ่อนทั้ง title bar และ menu bar
    // ... config อื่นๆ
  });
  
  // หรือซ่อนแบบถาวร
  mainWindow.setMenuBarVisibility(false);
}
```

---

## 📐 3. ปรับ Title Bar Style

### Windows/Linux:
```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    titleBarStyle: 'default',  // แบบปกติ
    // หรือ
    titleBarStyle: 'hidden',   // ซ่อน title bar แต่ยังมีปุ่ม minimize, maximize, close
    // ... config อื่นๆ
  });
}
```

### macOS:
```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    titleBarStyle: 'default',           // แบบปกติ
    // หรือ
    titleBarStyle: 'hidden',            // ซ่อน title bar
    // หรือ
    titleBarStyle: 'hiddenInset',       // ซ่อนแบบมี traffic lights
    // หรือ
    titleBarStyle: 'customButtonsOnHover', // แสดงปุ่มเมื่อ hover
    // ... config อื่นๆ
  });
}
```

---

## 🪟 4. Frameless Window (ไม่มีกรอบ)

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    frame: false,           // ไม่มี title bar และกรอบ
    transparent: true,      // พื้นหลังโปร่งใส (ใช้กับ frame: false)
    // ... config อื่นๆ
  });
}
```

### เพิ่มปุ่มปิด/ย่อ/ขยาย เอง (Custom Controls)

ในไฟล์ `src/main/index.js`:
```javascript
const { ipcMain } = require('electron');

// รับคำสั่งจาก renderer
ipcMain.on('window-minimize', () => {
  const win = BrowserWindow.getFocusedWindow();
  win.minimize();
});

ipcMain.on('window-maximize', () => {
  const win = BrowserWindow.getFocusedWindow();
  if (win.isMaximized()) {
    win.unmaximize();
  } else {
    win.maximize();
  }
});

ipcMain.on('window-close', () => {
  const win = BrowserWindow.getFocusedWindow();
  win.close();
});
```

ในไฟล์ `src/main/preload.js`:
```javascript
contextBridge.exposeInMainWorld('electronAPI', {
  minimizeWindow: () => ipcRenderer.send('window-minimize'),
  maximizeWindow: () => ipcRenderer.send('window-maximize'),
  closeWindow: () => ipcRenderer.send('window-close')
});
```

---

## 🔍 5. ปิด DevTools (Developer Tools)

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    // ... config อื่นๆ
  });

  // ไม่เปิด DevTools แม้ในโหมด development
  // if (!app.isPackaged) {
  //   mainWindow.webContents.openDevTools();  // ← ลบหรือ comment บรรทัดนี้
  // }
}

// หรือปิดการเปิด DevTools ทั้งหมด
app.on('web-contents-created', (event, contents) => {
  contents.on('before-input-event', (event, input) => {
    if (input.key === 'F12' || (input.control && input.shift && input.key === 'I')) {
      event.preventDefault();
    }
  });
});
```

---

## 🎯 6. ตั้งค่าตำแหน่งหน้าต่าง (Window Position)

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    x: 100,             // ตำแหน่ง X (จากซ้าย)
    y: 100,             // ตำแหน่ง Y (จากบน)
    center: true,       // กึ่งกลางหน้าจอ
    // ... config อื่นๆ
  });
}
```

---

## 📱 7. ตั้งค่าหน้าต่างแบบ Resizable

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    resizable: true,    // สามารถปรับขนาดได้ (default: true)
    // หรือ
    resizable: false,   // ไม่สามารถปรับขนาดได้
    // ... config อื่นๆ
  });
}
```

---

## 🎭 8. ตั้งค่าความโปร่งใส (Transparency)

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    transparent: true,      // พื้นหลังโปร่งใส
    backgroundColor: '#00000000', // สีพื้นหลัง (RGBA)
    // หรือ
    opacity: 0.95,          // ความทึบ (0.0 - 1.0)
    // ... config อื่นๆ
  });
}
```

---

## 🔒 9. Always on Top (อยู่บนสุดเสมอ)

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    alwaysOnTop: true,  // อยู่บนหน้าต่างอื่นเสมอ
    // ... config อื่นๆ
  });
  
  // หรือตั้งค่าทีหลัง
  mainWindow.setAlwaysOnTop(true);
}
```

---

## 🖱️ 10. ปิดการ Drag & Drop

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    // ... config อื่นๆ
  });
  
  // ปิดการ drag ไฟล์เข้ามา
  mainWindow.webContents.on('will-navigate', (event) => {
    event.preventDefault();
  });
}
```

---

## 🔊 11. ปิด/เปิด เสียงแจ้งเตือน

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    // ... config อื่นๆ
  });
  
  // ปิดเสียง
  mainWindow.webContents.setAudioMuted(true);
  
  // เปิดเสียง
  mainWindow.webContents.setAudioMuted(false);
}
```

---

## 🔎 12. ตั้งค่า Zoom Level

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    // ... config อื่นๆ
  });
  
  mainWindow.loadURL(WEB_URL).then(() => {
    // ซูม 110%
    mainWindow.webContents.setZoomFactor(1.1);
    
    // หรือ ซูม 90%
    // mainWindow.webContents.setZoomFactor(0.9);
  });
}
```

---

## 🎨 13. เปลี่ยนสี Background (ก่อนโหลด)

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    backgroundColor: '#2e2c29',  // สีเทาเข้ม
    // หรือ
    backgroundColor: '#ffffff',  // สีขาว
    // หรือ
    backgroundColor: '#000000',  // สีดำ
    // ... config อื่นๆ
  });
}
```

---

## 📏 14. Full Screen Mode

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    fullscreen: true,       // เปิดแบบเต็มจอ
    // หรือ
    kiosk: true,            // โหมด Kiosk (ไม่สามารถออกได้)
    // ... config อื่นๆ
  });
  
  // หรือตั้งค่าทีหลัง
  // mainWindow.setFullScreen(true);
}
```

---

## 🖼️ 15. เปลี่ยน Icon แอป

### ขั้นตอนที่ 1: เตรียม Icon
1. สร้างไฟล์ `icon.png` ขนาด **512x512 px**
2. วางไว้ในโฟลเดอร์ `resources/`

### ขั้นตอนที่ 2: ตั้งค่าใน Code

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    icon: path.join(__dirname, '../../resources/icon.png'),
    // บน Windows ควรใช้ .ico
    // icon: path.join(__dirname, '../../resources/icon.ico'),
    // ... config อื่นๆ
  });
}
```

### ขั้นตอนที่ 3: สร้างไฟล์ .ico (สำหรับ Windows)

ใช้เว็บไซต์: https://www.icoconverter.com/
- Upload ไฟล์ PNG
- Download ไฟล์ .ico
- วางในโฟลเดอร์ `resources/`

---

## 🎯 16. ซ่อนหน้าต่างจนกว่าจะโหลดเสร็จ

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    show: false,        // ไม่แสดงทันที
    // ... config อื่นๆ
  });
  
  mainWindow.loadURL(WEB_URL);
  
  // แสดงเมื่อโหลดเสร็จ
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });
}
```

---

## ⚡ 17. เพิ่ม Loading Screen

### สร้างไฟล์ `src/renderer/loading.html`:

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Loading...</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      color: white;
    }
    .spinner {
      width: 50px;
      height: 50px;
      border: 5px solid rgba(255,255,255,0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    h2 { margin-top: 20px; font-weight: 300; }
  </style>
</head>
<body>
  <div class="spinner"></div>
  <h2>Loading Application...</h2>
</body>
</html>
```

### แก้ไข `src/main/index.js`:

```javascript
let loadingWindow;

function createLoadingWindow() {
  loadingWindow = new BrowserWindow({
    width: 400,
    height: 300,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false
  });
  loadingWindow.loadFile(path.join(__dirname, '../renderer/loading.html'));
}

function createWindow() {
  // สร้าง loading screen ก่อน
  createLoadingWindow();
  
  const mainWindow = new BrowserWindow({
    show: false,
    width: 1200,
    height: 800,
    // ... config อื่นๆ
  });

  mainWindow.loadURL(WEB_URL);

  mainWindow.once('ready-to-show', () => {
    // ปิด loading screen
    if (loadingWindow) {
      loadingWindow.close();
      loadingWindow = null;
    }
    // แสดงหน้าต่างหลัก
    mainWindow.show();
  });
}
```

---

## 🌐 18. จัดการ External Links

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    // ... config อื่นๆ
  });

  // เปิด external links ใน browser แทน
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    // ถ้าเป็น external link
    if (url.startsWith('http://') || url.startsWith('https://')) {
      require('electron').shell.openExternal(url);
      return { action: 'deny' };
    }
    // ถ้าเป็น link ภายใน app
    return { action: 'allow' };
  });
}
```

---

## 🔐 19. Disable Zoom (ไม่ให้ซูมได้)

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    // ... config อื่นๆ
  });

  mainWindow.webContents.on('before-input-event', (event, input) => {
    if (input.control && (input.key === '=' || input.key === '-' || input.key === '0')) {
      event.preventDefault();
    }
  });
}
```

---

## 📋 20. Disable Right Click (ปิดคลิกขวา)

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    // ... config อื่นๆ
  });

  mainWindow.webContents.on('context-menu', (event) => {
    event.preventDefault();
  });
}
```

---

## 💾 21. จดจำขนาดหน้าต่าง (Remember Window Size)

ติดตั้ง package:
```bash
npm install electron-store
```

ใน `src/main/index.js`:
```javascript
const Store = require('electron-store');
const store = new Store();

function createWindow() {
  // โหลดขนาดที่เคยบันทึกไว้
  const windowBounds = store.get('windowBounds', {
    width: 1200,
    height: 800
  });

  const mainWindow = new BrowserWindow({
    ...windowBounds,
    // ... config อื่นๆ
  });

  // บันทึกขนาดเมื่อปิดหน้าต่าง
  mainWindow.on('close', () => {
    store.set('windowBounds', mainWindow.getBounds());
  });
}
```

---

## 🎨 22. Custom CSS ใน Web Content

```javascript
function createWindow() {
  const mainWindow = new BrowserWindow({
    // ... config อื่นๆ
  });

  mainWindow.loadURL(WEB_URL).then(() => {
    // ใส่ custom CSS
    mainWindow.webContents.insertCSS(`
      body {
        background-color: #1a1a1a !important;
      }
      /* ซ่อน scrollbar */
      ::-webkit-scrollbar {
        display: none;
      }
    `);
  });
}
```

---

## 🌙 23. Dark Mode / Light Mode

```javascript
const { nativeTheme } = require('electron');

function createWindow() {
  const mainWindow = new BrowserWindow({
    // ... config อื่นๆ
  });

  // ตั้งค่า theme
  nativeTheme.themeSource = 'dark';   // dark mode
  // หรือ
  nativeTheme.themeSource = 'light';  // light mode
  // หรือ
  nativeTheme.themeSource = 'system'; // ตาม system
}
```

---

## 📱 24. Responsive Window (ปรับตาม Screen)

```javascript
const { screen } = require('electron');

function createWindow() {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width, height } = primaryDisplay.workAreaSize;

  const mainWindow = new BrowserWindow({
    width: Math.floor(width * 0.8),   // 80% ของหน้าจอ
    height: Math.floor(height * 0.8),
    // ... config อื่นๆ
  });
}
```

---

## 🎯 25. Multiple Windows (หลายหน้าต่าง)

```javascript
let mainWindow;
let settingsWindow;

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    // ... config
  });
  mainWindow.loadURL(WEB_URL);
}

function createSettingsWindow() {
  settingsWindow = new BrowserWindow({
    width: 600,
    height: 400,
    parent: mainWindow,      // เป็น child ของ main window
    modal: true,             // เป็น modal
    show: false,
    // ... config
  });
  settingsWindow.loadFile('settings.html');
  settingsWindow.once('ready-to-show', () => {
    settingsWindow.show();
  });
}
```

---

## 🔧 ตัวอย่าง Config แนะนำ

### 1. Simple Clean Look
```javascript
const mainWindow = new BrowserWindow({
  width: 1200,
  height: 800,
  autoHideMenuBar: true,
  backgroundColor: '#ffffff',
  webPreferences: {
    nodeIntegration: false,
    contextIsolation: true
  }
});
```

### 2. Frameless Modern App
```javascript
const mainWindow = new BrowserWindow({
  width: 1200,
  height: 800,
  frame: false,
  transparent: true,
  resizable: true,
  backgroundColor: '#00000000',
  webPreferences: {
    nodeIntegration: false,
    contextIsolation: true
  }
});
```

### 3. Kiosk Mode (Full Screen)
```javascript
const mainWindow = new BrowserWindow({
  kiosk: true,
  fullscreen: true,
  frame: false,
  webPreferences: {
    nodeIntegration: false,
    contextIsolation: true
  }
});
```

---

## 📚 Resources

- [Electron BrowserWindow Docs](https://www.electronjs.org/docs/latest/api/browser-window)
- [Electron Window Customization](https://www.electronjs.org/docs/latest/tutorial/window-customization)
- [Icon Generator](https://www.icoconverter.com/)
- [Color Picker](https://htmlcolorcodes.com/)

---

## 💡 Tips

1. **ทดสอบบน Windows/Mac/Linux** - UI อาจแสดงผลต่างกันในแต่ละ OS
2. **ใช้ DevTools** - กด F12 เพื่อดู console และ debug
3. **Build ทดสอบ** - รัน `npm run build:win` เพื่อทดสอบไฟล์ .exe
4. **เก็บ backup** - สำรองไฟล์ก่อนแก้ไข config
5. **อ่าน Docs** - Electron มี config เพิ่มเติมอีกเยอะมาก

---

## 🐛 Troubleshooting

**หน้าต่างขาวเปล่า:**
- ตรวจสอบ URL ถูกต้องหรือไม่
- เปิด DevTools ดู console error

**Icon ไม่แสดง:**
- ตรวจสอบ path ของไฟล์ icon
- Build ใหม่หลังเปลี่ยน icon

**ขนาดหน้าต่างผิดปกติ:**
- ล้าง cache: ลบโฟลเดอร์ `out/` และ build ใหม่
- ตรวจสอบ `minWidth`, `minHeight`

---

สร้างโดย: GitHub Copilot  
อัพเดตล่าสุด: 2026-06-09
