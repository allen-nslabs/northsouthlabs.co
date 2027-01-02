// Copies the films of Space Industrialization into the finished site. They are too large for this repository, so they wait in a GitHub release.
// Runs on Vercel; to try it here: FILMS=1 npm run build
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

if (process.env.VERCEL || process.env.FILMS) {
  const { from, films } = JSON.parse(await readFile(new URL('films.json', import.meta.url)))
  const to = new URL('dist/space-files/', import.meta.url)
  await mkdir(to, { recursive: true })
  await Promise.all(films.map(async ({ file, sha256 }) => {
    for (let tries = 1; ; tries++) {
      try {
        const answer = await fetch(from + file)
        if (!answer.ok) throw new Error(`HTTP ${answer.status}`)
        const bytes = Buffer.from(await answer.arrayBuffer())
        if (createHash('sha256').update(bytes).digest('hex') !== sha256) throw new Error('wrong checksum')
        await writeFile(new URL(file, to), bytes)
        console.log(`film ${file}: ${(bytes.length / 1e6).toFixed(1)} MB`)
        return
      } catch (error) {
        if (tries === 4) throw new Error(`film ${file}: ${error.message}`) // stops the build, so the site that is online stays as it is
        await new Promise((next) => setTimeout(next, 3000 * tries))
      }
    }
  }))
}
