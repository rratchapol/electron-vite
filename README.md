# Electron + Vite Desktop App

Desktop application wrapper สำหรับ Web App ที่ Deploy แล้ว โดยใช้ Electron + Vite

🔗 **Web App**: [https://pomodoro-dragon.vercel.app](https://pomodoro-dragon.vercel.app)

---

## 📋 คุณสมบัติ

- ✅ โหลด URL จาก Web ที่ Deploy แล้ว
- ✅ ไม่ต้อง rebuild เมื่ออัปเดตเว็บ
- ✅ Build เป็น .exe, .dmg, .AppImage
- ✅ Auto-hide menu bar
- ✅ Support Windows, macOS, Linux

---

## 🏗️ Architecture

```
themplate/
├── src/
│   ├── main/
│   │   ├── index.js          # Main process (โหลด URL)
│   │   └── preload.js        # Preload script
│   └── renderer/
│       ├── index.html        # Fallback HTML
│       └── loading.html      # Loading screen (optional)
├── resources/
│   └── icon.png              # App icon
├── out/                      # Build output (auto-generated)
├── release/                  # Distribution files (auto-generated)
├── package.json              # Dependencies & scripts
├── electron.vite.config.js   # Vite configuration
├── electron-builder.json5    # Build configuration
├── .gitignore
├── detail.md                 # โครงสร้างโปรเจคแบบละเอียด
├── Manual.md                 # คู่มือปรับแต่ง UI
└── README.md
```

### การทำงาน

```
┌─────────────────────────────────────────┐
│  Electron App (Desktop)                 │
│  ┌───────────────────────────────────┐  │
│  │  BrowserWindow                    │  │
│  │  ↓ loadURL()                      │  │
│  │  https://pomodoro-dragon.vercel.app│ │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

- **Main Process** (`src/main/index.js`) - ควบคุมหน้าต่างและโหลด URL
- **Preload Script** (`src/main/preload.js`) - Bridge ระหว่าง main และ renderer
- **Renderer Process** - แสดง web content จาก URL

---

## 🚀 การติดตั้ง

```bash
# Clone repository
git clone https://github.com/rratchapol/electron-vite.git
cd electron-vite

# ติดตั้ง dependencies
npm install
```

---

## 💻 การใช้งาน

### Development Mode
```bash
npm run dev
```

### Build Production

```bash
# Windows (.exe)
npm run build:win

# macOS (.dmg)
npm run build:mac

# Linux (.AppImage)
npm run build:linux
```

ไฟล์ที่ build เสร็จจะอยู่ในโฟลเดอร์ `release/`

---

## ⚙️ การปรับแต่ง

### เปลี่ยน URL
แก้ไขใน `src/main/index.js`:
```javascript
const WEB_URL = 'https://your-app.vercel.app';
```

### ปรับแต่ง UI
ดูคู่มือครบถ้วนใน [Manual.md](Manual.md)
- ขนาดหน้าต่าง
- ซ่อน/แสดง menu bar
- Full screen mode
- Custom window style
- และอื่นๆ อีกมากมาย

### เปลี่ยน Icon
1. วางไฟล์ `icon.png` (512x512 px) ในโฟลเดอร์ `resources/`
2. Build ใหม่

---

## 📦 Scripts

| คำสั่ง | คำอธิบาย |
|--------|---------|
| `npm run dev` | รัน development mode |
| `npm run build` | Build main & renderer process |
| `npm run preview` | Preview production build |
| `npm run build:win` | Build สำหรับ Windows |
| `npm run build:mac` | Build สำหรับ macOS |
| `npm run build:linux` | Build สำหรับ Linux |

---

## 🔄 การอัปเดตเว็บ

เมื่ออัปเดตเว็บบน Vercel แล้ว Desktop app จะได้เวอร์ชันใหม่ทันทีโดย:
- เปิด app ใหม่ หรือ
- กด **F5** หรือ **Ctrl+R** เพื่อ refresh

**ไม่ต้อง rebuild หรือ distribute app ใหม่!**

---

## 📚 เอกสารเพิ่มเติม

- [detail.md](detail.md) - โครงสร้างโปรเจคแบบละเอียด
- [Manual.md](Manual.md) - คู่มือปรับแต่ง UI ครบถ้วน (25 หัวข้อ)
- [Electron Docs](https://www.electronjs.org/docs)
- [Electron Vite](https://electron-vite.org/)

---

## 🛠️ Tech Stack

- **Electron** ^28.0.0 - Desktop app framework
- **Vite** ^5.0.0 - Build tool
- **electron-vite** ^2.0.0 - Electron + Vite integration
- **electron-builder** ^24.9.1 - App packaging

---

## 📝 License

MIT

---

## 👨‍💻 Author

Created by [rratchapol](https://github.com/rratchapol)

---

## 🐛 Troubleshooting

**แอปขาวเปล่า:**
- ตรวจสอบ URL ใน `src/main/index.js`
- ตรวจสอบ internet connection

**Build ล้มเหลว:**
```bash
# ลบ build cache
rm -rf out/ release/

# Build ใหม่
npm run build
npm run build:win
```

**ต้องการความช่วยเหลือ:**
- เปิด Issue ที่: https://github.com/rratchapol/electron-vite/issues

---

**Happy Coding!** 🚀
