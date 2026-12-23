import { defineConfig } from 'vite'
import content from './src/content.js'
import { locations } from './src/locations.js'

// Keep the complete document readable before JS, during loading and without WebGL.
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.endsWith('/three.core.js')) return 'three-core'
        }
      }
    }
  },
  server: { host: '127.0.0.1', watch: { ignored: ['**/.team/**', '**/.verification/**'] } },
  plugins: [{
    name: 'portfolio-content',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL
        const site = process.env.SITE_URL || (domain ? 'https://' + domain : process.env.URL || '')
        const fields = { ...content, site: site.replace(/\/$/, ''), locations: locations(content) }
        return html.replace(/{{(\w+)}}/g, (_, field) => fields[field])
      }
    }
  }]
})
