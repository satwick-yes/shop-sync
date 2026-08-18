const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow () {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    title: "ShopSync",
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  // Load the React app from the dist folder built by Vite
  win.loadFile(path.join(__dirname, 'dist', 'index.html'))
  
  // Optional: open dev tools for debugging
  // win.webContents.openDevTools()
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})
