import { getDraft } from "@/lib/db";
import Link from "next/link";

export default async function DraftReviewPage({ params }: { params: { id: string } }) {
  // Await params according to Next.js 15 Server Components pattern if necessary, but in earlier versions it's synchronous. We will just use it normally. Local Next setup might be 15, so await params is safer.
  const resolvedParams = await params;
  const draft = await getDraft(resolvedParams.id);

  if (!draft) {
    return <div className="p-10 text-center text-xl text-slate-600">해당 문서를 찾을 수 없습니다.</div>;
  }

  return (
    <main className="min-h-screen p-8 bg-slate-50 text-slate-900 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Link href="/" className="text-slate-500 hover:text-slate-800 text-sm font-semibold transition">&larr; 대시보드로 돌아가기</Link>
        </div>
        
        <header className="flex justify-between items-end mb-10 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-blue-500"></div>
          <div>
            <span className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-2 block">DRAFT INSPECTION</span>
            <h1 className="text-3xl font-extrabold text-slate-800 mb-2 leading-tight">{draft.originalTitle}</h1>
            <p className="text-slate-500 text-sm">생성 ID: {draft.id}</p>
          </div>
          <div className="flex gap-3">
            <a 
              href={`/render?id=${draft.id}`} 
              target="_blank"
              className="px-5 py-3 border border-slate-200 rounded-xl bg-white text-slate-700 font-semibold hover:bg-slate-50 transition shadow-sm"
            >
              렌더링 템플릿 보기
            </a>
            <button className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition duration-200">
              인스타그램 발행 (진행 예정)
            </button>
          </div>
        </header>

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">슬라이드 구성 (7단계)</h2>
            <span className="text-sm text-slate-500">포스트 발행 전 오타나 문맥을 검수하세요.</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {draft.slides.map((slide, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col group hover:shadow-md transition">
                <div 
                  className="h-52 w-full bg-slate-800 relative transition duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${slide.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                >
                  <div className="absolute inset-0 bg-black/40"></div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-5">
                    <span className="text-blue-400 font-bold uppercase tracking-wider text-sm drop-shadow-md">
                      {index === 0 ? "Thumbnail" : `Step ${index}`}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1 bg-white relative z-10">
                  <h3 className="font-extrabold text-lg mb-3 text-slate-800 line-clamp-2 leading-snug h-12">
                    {slide.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-5 line-clamp-3 leading-relaxed flex-1 font-medium">
                    {slide.content}
                  </p>
                  <div className="text-xs text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <span className="font-bold text-slate-700 block mb-1">이미지 생성 프롬프트:</span>
                    <span className="line-clamp-2 italic">{slide.imagePrompt}</span>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
                    <button className="flex-1 py-2 text-sm font-semibold text-slate-600 bg-slate-50 rounded-lg hover:bg-slate-100 transition">텍스트 수정</button>
                    <button className="flex-1 py-2 text-sm font-semibold text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition">이미지 재생성</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
