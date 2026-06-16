# Themplate Desktop

Electron desktop wrapper for the deployed Pomodoro Dragon web app.

## Web App

https://pomodoro-dragon.vercel.app

## Architecture

```text
themplate/
  src/
    main/
      index.js      Main Electron process
      preload.js    Intentionally empty preload for remote content
    renderer/
      index.html    Offline and retry fallback page
  resources/
    icon.png
  electron.vite.config.js
  electron-builder.json5
  package.json
```

The app opens the deployed web app in an Electron `BrowserWindow`. Remote navigation is restricted to the configured app origin, and the local renderer page is used only when the remote app fails to load.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run build:win
npm run build:mac
npm run build:linux
```

Build output is generated in `out/`, and packaged apps are generated in `release/`.

## Security Notes

- `nodeIntegration` is disabled.
- `contextIsolation` is enabled.
- `sandbox` is enabled.
- The preload file does not expose Electron APIs to remote content.
- Navigation and new windows are restricted to `https://pomodoro-dragon.vercel.app`.

## Customization

Change the remote web app URL in `src/main/index.js`:

```js
const WEB_URL = 'https://your-app.example.com';
```

If the web app needs desktop APIs later, add only narrow and validated methods in `src/main/preload.js`.
