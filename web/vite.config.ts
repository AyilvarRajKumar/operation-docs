import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import fs from 'fs'

const VIRTUAL_MODULE_ID = 'virtual:markdown-content'
const RESOLVED_VIRTUAL_MODULE_ID = '\0' + VIRTUAL_MODULE_ID

/**
 * Vite plugin that reads all markdown files from the repository root
 * (parent directory of web/) at build time and exposes them as a virtual module.
 * This ensures markdown content loads correctly regardless of the build base directory
 * (e.g., on Netlify where base is set to "web/").
 */
function markdownContentPlugin(): Plugin {
  const repoRoot = path.resolve(import.meta.dirname, '..')

  function collectMarkdownFiles(dir: string, baseDir: string): Record<string, string> {
    const result: Record<string, string> = {}
    const entries = fs.readdirSync(dir, { withFileTypes: true })

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name)
      const relativePath = path.relative(baseDir, fullPath)

      // Skip web/, .agents/, node_modules/, and hidden directories
      if (
        entry.name.startsWith('.') ||
        entry.name === 'web' ||
        entry.name === 'node_modules' ||
        entry.name === '.agents'
      ) {
        continue
      }

      if (entry.isDirectory()) {
        Object.assign(result, collectMarkdownFiles(fullPath, baseDir))
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        // Use forward slashes for consistent path keys
        const key = relativePath.split(path.sep).join('/')
        result[key] = fs.readFileSync(fullPath, 'utf-8')
      }
    }

    return result
  }

  return {
    name: 'markdown-content',
    resolveId(id) {
      if (id === VIRTUAL_MODULE_ID) {
        return RESOLVED_VIRTUAL_MODULE_ID
      }
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_MODULE_ID) {
        const markdownFiles = collectMarkdownFiles(repoRoot, repoRoot)
        return `export default ${JSON.stringify(markdownFiles)};`
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), markdownContentPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
