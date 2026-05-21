#!/usr/bin/env node
import { startReportServer } from './server.js'
import { DEFAULT_PORT } from './constants.js'

async function main() {
  const args = process.argv.slice(2)
  const options: Record<string, string | number | boolean> = {}

  for (let i = 0; i < args.length; i++) {
    const arg = args[i]
    if (arg.startsWith('--')) {
      const key = arg.slice(2)
      const nextArg = args[i + 1]
      if (nextArg && !nextArg.startsWith('--')) {
        options[key] = isNaN(Number(nextArg)) ? nextArg : Number(nextArg)
        i++
      } else {
        options[key] = true
      }
    }
  }

  console.log('🚀 Starting image-audit report server...')
  
  await startReportServer({
    port: (options.port as number) || DEFAULT_PORT,
    open: options.open !== 'false',
    root: (options.root as string) || process.cwd(),
    searchDirs: options.searchDirs ? (options.searchDirs as string).split(',') : undefined,
    assetDirs: options.assetDirs ? (options.assetDirs as string).split(',') : undefined,
    output: options.output as string,
  })
}

main().catch((err) => {
  console.error('Error:', err.message)
  process.exit(1)
})
