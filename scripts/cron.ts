import cron from 'node-cron';
import { exec } from 'child_process';
import util from 'util';

const execPromise = util.promisify(exec);

console.log("▶ EcoCard-AutoBot Cron Scheduler Started.");
console.log("▶ Scheduled to run daily at 08:00 AM.");

// Run every day at 08:00 AM
cron.schedule('0 8 * * *', async () => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] Executing daily auto-generation task...`);
  
  try {
    // 1. Fetch News and Generate Draft via Next.js API
    const { stdout, stderr } = await execPromise('curl -X POST http://localhost:3000/api/generate');
    console.log("Generate Output:", stdout);
    if (stderr) console.error("Generate Warning:", stderr);
    
    const response = JSON.parse(stdout);
    if (!response.success || !response.draft) {
      throw new Error("Failed to generate draft.");
    }
    
    const draftId = response.draft.id;
    console.log(`[${timestamp}] Draft generated successfully: ${draftId}`);
    
    // 2. Render PNG Images via Playwright
    console.log(`[${timestamp}] Booting Playwright Renderer...`);
    await execPromise(`npx tsx scripts/renderer.ts ${draftId}`);
    
    // 3. Publish to Instagram
    console.log(`[${timestamp}] Publishing to Instagram...`);
    const publishPayload = JSON.stringify({ id: draftId });
    const { stdout: pubOut } = await execPromise(`curl -X POST -H "Content-Type: application/json" -d '${publishPayload}' http://localhost:3000/api/publish`);
    
    console.log("Publish Output:", pubOut);
    console.log(`[${timestamp}] Task completed automatically.`);
    
  } catch (error) {
    console.error(`[${timestamp}] Cron task failed:`, error);
  }
});
