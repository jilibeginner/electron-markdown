const { app, BrowserWindow, ipcMain, dialog } = require('electron')
const path = require('path')
let win = null // 窗口实例
let tray = null // 托盘实例
let width = 800
let height = 600

/**
 * 创建新窗口的函数
 * 使用BrowserWindow模块创建一个应用窗口
 */
const createWindow = () => {
  win = new BrowserWindow({
    width,
    height,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  })
  win.loadFile('window1/index.html')
}

app.whenReady().then(() => {
  createWindow()
})

ipcMain.on('update-progress', (_, progress) => {
  win.setProgressBar(progress)
})
