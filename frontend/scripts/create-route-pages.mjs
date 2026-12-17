import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const projectDir = dirname(fileURLToPath(import.meta.url))
const distDir = join(projectDir, '..', 'dist')
const indexFile = join(distDir, 'index.html')
const siteBaseUrl = 'https://instantwaves.github.io/project-2027/'
const routeMetadata = {
  'application-form': {
    title: 'Crew anmelden · Tinder Group Hangouts',
    description: 'Bewirb deine Crew für das Tinder Group Hangouts Event mit Maria Ziffy am 31. Januar 2027 in Hamburg.',
  },
  confirm: {
    title: 'Bestätigung · Tinder Group Hangouts',
    description: 'Bestätige deine Teilnahme am Tinder Group Hangouts Event in Hamburg.',
  },
  datenschutzhinweise: {
    title: 'Datenschutzhinweise · Tinder Group Hangouts',
    description: 'Datenschutzhinweise zur Anmeldung und Teilnahme am Tinder Group Hangouts Event in Hamburg.',
  },
  impressum: {
    title: 'Impressum · Tinder Group Hangouts',
    description: 'Impressumsangaben zur Ticketing-Website von Instant Waves Media GmbH.',
  },
}

const baseHtml = await readFile(indexFile, 'utf8')
for (const route of Object.keys(routeMetadata)) {
  const routeDir = join(distDir, route)
  await mkdir(routeDir, { recursive: true })
  const { title, description } = routeMetadata[route]
  const canonicalUrl = `${siteBaseUrl}${route}/`
  const routeHtml = baseHtml
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${description}" />`)
  await writeFile(join(routeDir, 'index.html'), routeHtml)
}
