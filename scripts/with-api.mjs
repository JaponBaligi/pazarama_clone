import { spawn } from 'node:child_process'

const command = process.argv[2] || 'generate'
const api = spawn(process.execPath, ['server-api/index.js'], {
  stdio: 'inherit',
  env: { ...process.env, API_PORT: process.env.API_PORT || '3001' },
})

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function waitForApi() {
  for (let i = 0; i < 30; i += 1) {
    try {
      const res = await fetch('http://localhost:3001/api/health')
      if (res.ok) return
    } catch {
      /* retry */
    }
    await wait(200)
  }
  throw new Error('API ayağa kalkmadı')
}

try {
  await waitForApi()
  const child = spawn(process.platform === 'win32' ? 'npx.cmd' : 'npx', ['nuxt', command], {
    stdio: 'inherit',
    shell: true,
  })
  const code = await new Promise((resolve) => child.on('exit', resolve))
  api.kill()
  process.exit(typeof code === 'number' ? code : 1)
} catch (error) {
  api.kill()
  console.error(error)
  process.exit(1)
}
