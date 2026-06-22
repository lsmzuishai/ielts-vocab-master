import sharp from 'sharp'
import fs from 'fs'
import path from 'path'

const svgPath = path.resolve(process.cwd(), 'public/icon.svg')
const svgBuffer = fs.readFileSync(svgPath)

async function generate(size, filename) {
  await sharp(svgBuffer)
    .resize(size, size)
    .png()
    .toFile(path.resolve(process.cwd(), `public/${filename}`))
  console.log(`Generated ${filename}`)
}

await generate(192, 'icon-192x192.png')
await generate(512, 'icon-512x512.png')
