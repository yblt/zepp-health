const { io } = require('socket.io-client')
const fs = require('fs')
const path = require('path')

const SIMULATOR_URL = 'http://127.0.0.1:7650'
const DIST_DIR = path.join(__dirname, 'dist')

const files = fs.readdirSync(DIST_DIR).filter(f => f.endsWith('.zab'))
if (files.length === 0) {
  console.error('No .zab files found in dist/')
  process.exit(1)
}

const zabFile = path.join(DIST_DIR, files[0])
const zabData = fs.readFileSync(zabFile)
const projectName = '足健手环'
const appId = 20001

console.log('Connecting to simulator (' + SIMULATOR_URL + ')...')
const socket = io(SIMULATOR_URL)

socket.on('connect', () => {
  console.log('Connected to simulator!')
  console.log('Uploading app: ' + path.basename(zabFile) + ' (' + zabData.byteLength + ' bytes)')

  const dataArr = Array.from(new Uint8Array(zabData))
  const message = JSON.stringify({
    jsonrpc: '2.0',
    method: 'ide.simulator.preview',
    params: {
      target: '',
      projectName: projectName,
      appid: appId,
      size: zabData.byteLength,
      data: dataArr,
      devices: null
    },
    id: 1
  })

  socket.send(message)
  console.log('Upload sent.')
})

socket.on('message', (data) => {
  // Simulator uses string messages
  const msg = data.byteLength ? data : (typeof data === 'string' ? data : JSON.stringify(data))
  console.log('Simulator response:', msg)
})

socket.on('disconnect', (reason) => {
  console.log('Disconnected, app should be installed.')
  process.exit(0)
})

socket.on('connect_error', (err) => {
  console.error('Connect error:', err.message)
  process.exit(1)
})

setTimeout(() => {
  console.log('Timeout. App was sent. Closing.')
  process.exit(0)
}, 8000)
