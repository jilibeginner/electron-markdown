const { app, BrowserWindow } = require('electron')
require('electron-reload')(__dirname)
require('./menu')

const createWindow = () => {
  const win = new BrowserWindow({
    width: 1200,
    height: 1000,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  })
  return win
}

app.whenReady().then(() => {
  const win = createWindow()
  win.loadFile('./window1/index.html')
})
