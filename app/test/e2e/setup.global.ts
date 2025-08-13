import { spawn } from 'node:child_process'
import isPortReachable from 'is-port-reachable'

const PORT = 3000
const HOST = '::'

let serverProcess: ReturnType<typeof spawn> | null = null

/**
 * Start the Nuxt server for testing
 */
async function startServer(): Promise<void> {
  try {
    serverProcess = spawn('node', ['.output/server/index.mjs'], {
      stdio: 'inherit',
      env: { ...process.env, PORT: PORT.toString() },
      detached: false,
    })

    // Wait a bit for the server to start
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Verify the server is actually running
    const isRunning = await isPortReachable(PORT, { host: HOST })
    if (!isRunning) {
      throw new Error(`Server failed to start on port ${PORT}`)
    }

    console.log(`✅ Test server started on http://[${HOST}]:${PORT}`)
  }
  catch (error) {
    console.error('❌ Failed to start test server:', error)
    throw error
  }
}

function stopServer() {
  if (serverProcess) {
    serverProcess.kill()
  }
}

export const setup = async () => {
  const portInUse = await isPortReachable(PORT, { host: HOST })

  if (!portInUse) {
    await startServer()
  }
}

export const teardown = async () => {
  await stopServer()
}
