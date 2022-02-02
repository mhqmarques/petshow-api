import 'reflect-metadata'
import 'dotenv/config'
import { app } from './app'

const normalizePort = (numPort: number | string) => {
  if (typeof numPort === 'string') {
    const port = parseInt(numPort, 10)
    return port !== NaN ? port : 3000
  }

  return numPort >= 0 ? numPort : 3000
}

const port = normalizePort(process.env.PORT ?? '3000')

const start = (port: number | string) => {
  try {
    app.listen(port, () => {
      console.log(`Api running at: http://localhost:${port}`)
    })
  } catch (err) {
    console.error(err)
    process.exit()
  }
}

start(port)
