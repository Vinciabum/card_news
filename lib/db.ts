import fs from 'fs/promises';
import path from 'path';
import { NewsDraft } from './gemini';

const dbPath = path.join(process.cwd(), 'data', 'db.json');

export async function initDb() {
  try {
    await fs.mkdir(path.dirname(dbPath), { recursive: true });
    await fs.access(dbPath);
  } catch {
    await fs.writeFile(dbPath, JSON.stringify([]));
  }
}

export async function getDrafts(): Promise<NewsDraft[]> {
  await initDb();
  const data = await fs.readFile(dbPath, 'utf8');
  return JSON.parse(data);
}

export async function getDraft(id: string): Promise<NewsDraft | undefined> {
  const drafts = await getDrafts();
  return drafts.find(d => d.id === id);
}

export async function saveDraft(draft: NewsDraft) {
  const drafts = await getDrafts();
  const index = drafts.findIndex(d => d.id === draft.id);
  if (index >= 0) {
    drafts[index] = draft;
  } else {
    drafts.unshift(draft); // Add to beginning
  }
  await fs.writeFile(dbPath, JSON.stringify(drafts, null, 2));
}
