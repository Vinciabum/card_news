import { NextResponse } from "next/server";
import Parser from "rss-parser";
import { generateNewsDraft, generateImagesForDraft } from "@/lib/gemini";
import { saveDraft } from "@/lib/db";

const parser = new Parser();

export async function POST(request: Request) {
  try {
    // 1. Fetch Google News RSS for Economy
    const feed = await parser.parseURL("https://news.google.com/rss/search?q=economy&hl=ko&gl=KR&ceid=KR:ko");
    
    if (!feed.items || feed.items.length === 0) {
      return NextResponse.json({ error: "No news found" }, { status: 404 });
    }

    // Select the top news
    const topNews = feed.items[0];
    const newsContent = `${topNews.title}\n\n${topNews.contentSnippet || topNews.content}`;

    // 2. Generate JSON Script via Gemini
    let draft = await generateNewsDraft(newsContent);

    // 3. Generate Images (using placeholders for initial development phase)
    draft = await generateImagesForDraft(draft);

    // 4. Save to local DB
    await saveDraft(draft);

    return NextResponse.json({ success: true, draft });
  } catch (error: any) {
    console.error("Generation error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
