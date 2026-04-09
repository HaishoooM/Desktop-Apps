import { app, BrowserWindow, ipcMain, dialog, protocol, net } from 'electron'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

process.env.DIST = path.join(__dirname, '../dist')
process.env.VITE_PUBLIC = app.isPackaged ? process.env.DIST : path.join(process.env.DIST, '../public')
if (!process.env.VITE_PUBLIC) process.env.VITE_PUBLIC = ''
if (!process.env.DIST) process.env.DIST = ''

let win: BrowserWindow | null
const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL']

// Register custom protocol privileges
protocol.registerSchemesAsPrivileged([
  { scheme: 'media', privileges: { secure: true, supportFetchAPI: true, bypassCSP: true, stream: true } }
])

function createWindow() {
  win = new BrowserWindow({
    width: 1000,
    height: 800,
    icon: path.join(process.env.VITE_PUBLIC as string, 'icon.png'), // Default icon for now
    titleBarStyle: 'hidden', // Premium frameless look
    titleBarOverlay: {
      color: '#00000000', // Transparent overlay
      symbolColor: '#ffffff',
      height: 30
    },
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  })

  win.webContents.on('did-finish-load', () => {
    win?.webContents.send('main-process-message', (new Date).toLocaleString())
  })

  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL)
  } else {
    win.loadFile(path.join(process.env.DIST as string, 'index.html'))
  }
}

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

app.whenReady().then(() => {
  // Handle file selection
  ipcMain.handle('dialog:openFile', async () => {
    const { canceled, filePaths } = await dialog.showOpenDialog({
      properties: ['openFile', 'multiSelections'],
      filters: [{ name: 'Audio', extensions: ['mp3'] }]
    })
    if (canceled) return []
    return filePaths
  })

  // Handle media protocol for streaming audio
  // Handle media protocol for streaming audio
  protocol.handle('media', (request) => {
    const filePath = decodeURIComponent(request.url.slice('media://'.length))
    console.log('Media Request:', filePath)
    try {
      const fileUrl = pathToFileURL(filePath).toString()
      console.log('Fetching:', fileUrl)
      return net.fetch(fileUrl)
    } catch (error) {
      console.error('Media Protocol Error:', error)
      return new Response('Error loading media', { status: 500 })
    }
  })

  createWindow()
})
