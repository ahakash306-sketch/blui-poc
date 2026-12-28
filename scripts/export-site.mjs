import { build } from 'vite'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

async function bundle(input) {
  const { output } = await build({
    logLevel: 'error',
    build: {
      write: false,
      assetsInlineLimit: 1_000_000,
      cssCodeSplit: false,
      rollupOptions: { input, output: { format: 'iife', inlineDynamicImports: true } }
    }
  })
  const css = output.find(file => file.fileName.endsWith('.css')).source
  const js = output.find(file => file.type === 'chunk').code.replace(/<\/script/gi, '<\\/script')
  return { css, js }
}

const preview = await bundle('src/site/Preview.tsx')
const site = await bundle('src/site/site.js')
const frame = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>${preview.css}</style></head><body><div id="root"></div><script>${preview.js}</script></body></html>`
const embedded = JSON.stringify(frame).replaceAll('<', '\\u003c')
const code = site.js.replace(/(\w+)\.src=["'`]\.\/preview\.html["'`]/, (_, frameName) => frameName + '.srcdoc=' + embedded)
if (code === site.js) throw new Error('The preview frame could not be embedded.')

const hash = script => createHash('sha256').update(script).digest('base64')
const html = readFileSync('site.html', 'utf8')
  .replace("script-src 'self'", "script-src 'sha256-" + hash(code) + "' 'sha256-" + hash(preview.js) + "'")
  .replace(/connect-src [^;]+;/, "connect-src 'none';")
  .replace("frame-src 'self'", "frame-src 'self' about:")
  .replace('</head>', () => '<style>' + site.css + '</style></head>')
  .replace(/<script type="module"[^>]+><\/script>/, () => '<script>' + code + '</script>')

const dir = resolve('dist/standalone')
mkdirSync(dir, { recursive: true })
writeFileSync(resolve(dir, 'index.html'), html)
execFileSync('zip', ['-q', '-X', 'blui-website.zip', 'index.html'], { cwd: dir })
execFileSync('unzip', ['-tq', 'blui-website.zip'], { cwd: dir })
console.log(resolve(dir, 'blui-website.zip'))
