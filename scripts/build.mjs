import { access, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const dist = join(root, 'dist')
const temporary = join(root, 'node_modules', '.tmp')

await mkdir(temporary, { recursive: true })
const prerender = await mkdtemp(join(temporary, 'peartap-prerender-'))

try {
  await build({ root })
  await build({
    root,
    build: {
      ssr: 'src/prerender.ts',
      outDir: prerender,
      copyPublicDir: false,
      emitAssets: true,
      rolldownOptions: { output: { entryFileNames: 'prerender.mjs' } },
    },
  })

  const { fontUrl, renderApp } = await import(pathToFileURL(join(prerender, 'prerender.mjs')).href)
  await access(join(dist, fontUrl))

  const index = join(dist, 'index.html')
  const template = await readFile(index, 'utf8')
  if (!template.includes('<!--app-html-->') || !template.includes('<!--font-preload-->')) {
    throw new Error('Could not find the HTML placeholders for the prerendered page')
  }

  const html = template
    .replace('<!--font-preload-->', `<link rel="preload" href="${fontUrl}" as="font" type="font/woff2" crossorigin />`)
    .replace('<!--app-html-->', () => renderApp())
  await writeFile(index, html)
} finally {
  await rm(prerender, { recursive: true, force: true })
}
