import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

async function captureDraft(id: string) {
  const browser = await chromium.launch({ headless: true });
  // Using high scale factor for crisp text matching 1080x1350 output beautifully
  const context = await browser.newContext({
    viewport: { width: 1200, height: 1600 },
    deviceScaleFactor: 2, 
  });
  
  const page = await context.newPage();
  
  // Wait for the render template to load the specific draft ID
  await page.goto(`http://localhost:3000/render?id=${id}`, { waitUntil: 'networkidle' });

  const slides = page.locator('.slide-container');
  const count = await slides.count();
  
  if (count === 0) {
    console.error("No slides found. Make sure the ID is correct and Next.js server is running.");
    await browser.close();
    return;
  }

  const outDir = path.join(process.cwd(), 'output', id);
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  console.log(`Found ${count} slides. Capturing as PNGs...`);

  for (let i = 0; i < count; i++) {
    const slide = slides.nth(i);
    const outputPath = path.join(outDir, `slide_${i + 1}.png`);
    await slide.screenshot({ path: outputPath });
    console.log(`Saved slide_${i + 1}.png`);
  }

  await browser.close();
  console.log("Capture complete.");
}

const idArg = process.argv[2];
if (!idArg) {
  console.error("Usage: npx tsx scripts/renderer.ts <draft_id>");
  process.exit(1);
}

captureDraft(idArg).catch(console.error);
