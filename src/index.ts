import type { Plugin } from 'vite'
import type { ImageAuditOptions } from './types.js'
import { logAnalysisSummary } from './analyzer.js'
import { createReportContext, createReportMiddleware, startReportServer } from './server.js'
import { resolveOptions } from './constants.js'

export interface ViteImageAuditOptions extends ImageAuditOptions {
  /** Vite plugin apply filter */
  apply?: Plugin['apply']
  /** Mount path for the report UI */
  mountPath?: string
  /**
   * When true, mount report middleware on the Vite dev server instead of a separate port.
   * Access at http://localhost:<vite-port>/__image-audit__/
   */
  integrate?: boolean
  /**
   * When true, skip automatic scan on dev server start.
   * Use environment variable IMAGE_AUDIT=true or CLI command instead.
   */
  disableAutoRun?: boolean
}

export function imageAudit(options: ViteImageAuditOptions = {}): Plugin {
  const {
    mountPath = '/__image-audit__',
    integrate = false,
    apply: userApply,
    disableAutoRun = true,
    ...coreOptions
  } = options

  let serverStarted = false

  return {
    name: 'vite-plugin-image-audit',
    apply: userApply ?? 'serve',
    configureServer(server) {
      const root = server.config.root
      const opts = resolveOptions(coreOptions, root)

      // Check if image audit should run
      // Run when IMAGE_AUDIT=true or disableAutoRun=false
      const shouldRun = process.env.IMAGE_AUDIT === 'true' || !disableAutoRun

      if (!shouldRun) {
        console.log('[vite-plugin-image-audit] Skipped. Use IMAGE_AUDIT=true to enable.')
        return
      }

      console.log('[vite-plugin-image-audit] Scanning project images...')
      const ctx = createReportContext(coreOptions, root)
      logAnalysisSummary(ctx.result)

      const middleware = createReportMiddleware(ctx)

      if (integrate) {
        server.middlewares.use(mountPath, (req, res, next) => {
          const base = mountPath.endsWith('/') ? mountPath.slice(0, -1) : mountPath
          const originalUrl = req.url || '/'
          req.url = originalUrl.startsWith(base)
            ? originalUrl.slice(base.length) || '/'
            : originalUrl
          middleware(req, res, next)
        })
        const url = `http://localhost:${server.config.server.port}${mountPath}/`
        console.log(`[vite-plugin-image-audit] Report mounted at ${url}`)
      }
      else if (!serverStarted) {
        serverStarted = true
        startReportServer({ ...coreOptions, open: opts.open, port: opts.port }, root)
      }
    },
  }
}

export default imageAudit

// Re-export types
export type { ImageAuditOptions, AnalysisResult, ImageInfo, ReportServerHandle } from './types.js'
