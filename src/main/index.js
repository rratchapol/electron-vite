const { app, BrowserWindow } = require('electron');
const path = require('path');

// URL ของ Web ที่ Deploy แล้ว
const WEB_URL = 'https://pomodoro-dragon.vercel.app';

// สร้างหน้าต่างแอป
function createWindow() {
  const mainWindow = new BrowserWindow({
    // ปรับ icon และขนาดหน้าต่างตามต้องการ
    // icon: path.join(__dirname, '../../resources/icon.png'), 
    // fullscreen: true,
    width: 1200,
    height: 800,
    autoHideMenuBar: true,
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
  //ซ่อน menu bar
  mainWindow.setMenuBarVisibility(false);
  // โหลด URL จาก Web ที่ Deploy แล้ว
  mainWindow.loadURL(WEB_URL);

  // เปิด DevTools (สำหรับ development)
//   if (!app.isPackaged) {
//     mainWindow.webContents.openDevTools();
//   }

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
