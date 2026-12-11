import { access, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const dist = join(root, 'dist')
const temporary = join(root, 'node_modules', '.tmp')
const pages = {
  'index.html': 'renderApp',
  'privacy/index.html': 'renderPrivacyPolicy',
  'terms/index.html': 'renderTerms',
}

await mkdir(temporary, { recursive: true })
const prerender = await mkdtemp(join(temporary, 'peartap-prerender-'))

try {
  await build({
    root,
    build: { rolldownOptions: { input: Object.keys(pages).map((path) => join(root, path)) } },
  })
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

  const rendered = await import(pathToFileURL(join(prerender, 'prerender.mjs')).href)
  const { fontUrl } = rendered
  await access(join(dist, fontUrl))

  await Promise.all(Object.entries(pages).map(async ([path, render]) => {
    const file = join(dist, path)
    const template = await readFile(file, 'utf8')
    if (!template.includes('<!--app-html-->') || !template.includes('<!--font-preload-->')) {
      throw new Error(`Could not find the HTML placeholders for ${path}`)
    }

    const html = template
      .replace('<!--font-preload-->', `<link rel="preload" href="${fontUrl}" as="font" type="font/woff2" crossorigin />`)
      .replace('<!--app-html-->', rendered[render])
    await writeFile(file, html)
  }))
} finally {
  await rm(prerender, { recursive: true, force: true })
}
