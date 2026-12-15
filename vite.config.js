import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Emit a 404.html copy of index.html so client-side routes work on static hosts
// such as GitHub Pages when a deep link is opened or refreshed.
function spaFallback404() {
  return {
    name: 'spa-fallback-404',
    enforce: 'post',
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (index && index.type === 'asset') {
        this.emitFile({ type: 'asset', fileName: '404.html', source: index.source })
      }
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), spaFallback404()],
})
