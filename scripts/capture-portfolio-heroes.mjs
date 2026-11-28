import { chromium } from 'playwright'
import { mkdir } from 'fs/promises'
import path from 'path'

const outDir = path.resolve('public/portfolio')

const sites = [
  { file: 'havocline.jpg', url: 'https://www.havoclinesolutions.com/' },
  { file: 'resumeforge.jpg', url: 'https://resume4u.in/' },
  { file: 'ujala-electric.jpg', url: 'https://www.ujalaelectric.com/' },
  { file: 'sarada-rice.jpg', url: 'https://sarada-web.vercel.app/' },
  { file: 'smps-school.jpg', url: 'https://frontend-weld-nu-14.vercel.app/' },
  { file: 'jewel-affairs.jpg', url: 'https://jewel-affairs.vercel.app/' },
  { file: 'fin-scope.jpg', url: 'https://fin-scope-sbd.vercel.app/' },
  { file: 'villagemart.jpg', url: 'https://villagemartapp.in/' },
  { file: 'amlu.jpg', url: 'https://amlu.vercel.app/' },
]

await mkdir(outDir, { recursive: true })

const browser = await chromium.launch({ headless: true })
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
})

for (const site of sites) {
  const page = await context.newPage()
  try {
    console.log(`Capturing ${site.url}`)
    await page.goto(site.url, { waitUntil: 'domcontentloaded', timeout: 60000 })
    await page.waitForTimeout(2500)
    // Hide sticky chat widgets that clutter the hero crop
    await page.addStyleTag({
      content: `
        [class*="whatsapp"], [id*="whatsapp"], [href*="wa.me"],
        .fixed.bottom-6, .fixed.bottom-4, iframe[src*="whatsapp"] {
          display: none !important;
        }
      `,
    })
    const target = path.join(outDir, site.file)
    await page.screenshot({
      path: target,
      type: 'jpeg',
      quality: 82,
      clip: { x: 0, y: 0, width: 1440, height: 900 },
    })
    console.log(`Saved ${site.file}`)
  } catch (err) {
    console.error(`Failed ${site.url}:`, err.message)
  } finally {
    await page.close()
  }
}

await browser.close()
console.log('Done')
