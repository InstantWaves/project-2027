import { copyFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const projectDir = dirname(fileURLToPath(import.meta.url))
const distDir = join(projectDir, '..', 'dist')
const indexFile = join(distDir, 'index.html')

for (const route of ['application-form', 'confirm', 'datenschutzhinweise']) {
  const routeDir = join(distDir, route)
  await mkdir(routeDir, { recursive: true })
  await copyFile(indexFile, join(routeDir, 'index.html'))
}
