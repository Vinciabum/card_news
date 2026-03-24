import { NextResponse } from "next/server";
import { getDraft } from "@/lib/db";
import { publishToInstagram } from "@/lib/instagram";

export async function POST(request: Request) {
  try {
    const { id } = await request.json();
    
    if (!id) return NextResponse.json({ error: "Draft ID is required" }, { status: 400 });

    const draft = await getDraft(id);
    if (!draft) return NextResponse.json({ error: "Draft not found" }, { status: 404 });

    // Assuming we ran the renderer, we would upload the saved PNGs from /output/[id]
    // Since Graph API requires public URLs, we simulate upload or use a public bucket URL.
    
    // Prepare dummy public URLs or original placeholder images for now
    const dummyImageUrls = draft.slides.map(s => s.imageUrl || "https://via.placeholder.com/1080x1350/0f172a/ffffff");
    
    // Caption generation from slides
    const caption = `[에코카드] ${draft.originalTitle}\n\n#경제상식 #뉴스 #카드뉴스 #자동화`;

    const result = await publishToInstagram(dummyImageUrls, caption);

    if (!result.success) {
      throw new Error(result.error);
    }

    return NextResponse.json({ success: true, result });
  } catch (error: any) {
    console.error("Publish error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
