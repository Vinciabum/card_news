import { Play, TrendingUp, Calendar as CalIcon, ChevronRight } from "lucide-react";
import Link from 'next/link';
import { getDrafts } from "@/lib/db";

export default async function DashboardPage() {
  const drafts = await getDrafts();

  // Basic stats calculations from real data
  const today = new Date().toDateString();
  const todaysDrafts = drafts.filter(d => new Date(parseInt(d.id)).toDateString() === today);
  
  // Weekly simulation (for the chart) - just taking lengths or randomly distributing if < 7
  // In a real app, we'd group by Date.
  const chartData = [0, 0, 0, 1, 2, 4, todaysDrafts.length].map((val, i) => Math.max(10, val * 20)); // Dummy scale for visual purpose
  const chartLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  // Recent 3 drafts for the list
  const recentDrafts = drafts.slice(0, 3);

  return (
    <div className="flex flex-col gap-8 max-w-[1400px] mx-auto">
      
      {/* Top Row Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main large gradient card */}
        <div className="lg:col-span-2 relative rounded-[2rem] overflow-visible bg-gradient-to-br from-[#1b5d6f] via-[#4d8699] to-[#ebdcc2] p-10 text-white shadow-xl min-h-[340px]">
          <div className="relative z-10 w-full md:w-1/2">
            <h3 className="text-white/80 font-medium mb-2 tracking-wide text-lg">오늘 생성된 카드뉴스</h3>
            <div className="text-8xl font-bold mb-8">{todaysDrafts.length}</div>
            
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <StarIcon />
                </div>
                <div>
                  <p className="text-white/60 text-sm font-semibold">대기 중 (Pending)</p>
                  <p className="text-xl font-bold">{todaysDrafts.length}건</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <TrendingUp size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-white/60 text-sm font-semibold">전체 누적 건수</p>
                  <p className="text-xl font-bold">{drafts.length}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Floating button configured correctly to form action */}
          <form action="/api/generate" method="POST" className="absolute -bottom-5 left-[50%] md:left-auto md:right-10 z-20">
            <button type="submit" className="bg-[#165163] text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:bg-[#124151] transition flex items-center gap-2 text-sm tracking-widest whitespace-nowrap">
              새로운 초안 강제 수집 트리거 &gt;
            </button>
          </form>
          
          {/* Abstract Illustration Placeholder */}
          <div className="absolute right-0 top-0 w-1/2 h-full hidden md:flex items-center justify-center opacity-90 z-0">
            <svg viewBox="0 0 200 200" className="w-[80%] h-[80%] opacity-80" xmlns="http://www.w3.org/2000/svg">
              <path fill="#ffffff" d="M43.7,-74.6C56.6,-66.1,66.8,-53.4,75.3,-39.4C83.7,-25.4,90.4,-10.1,88.7,4.4C87,18.9,76.8,32.6,65.3,42.5C53.9,52.4,41.2,58.6,28,66.1C14.8,73.5,1,82.3,-12.3,81.3C-25.6,80.3,-38.4,69.5,-52.4,60.1C-66.5,50.7,-81.9,42.7,-88.9,30C-95.9,17.2,-94.6,0,-89,-14.8C-83.3,-29.6,-73.3,-41.8,-60.1,-49.6C-46.9,-57.4,-30.5,-60.8,-15.8,-66.4C-1.1,-72.1,11.8,-80.1,26.4,-82C41,-84,51.8,-80,43.7,-74.6Z" transform="translate(100 100) scale(0.9)" />
              <circle cx="120" cy="80" r="40" fill="#1b5d6f" />
              <rect x="70" y="100" width="60" height="40" rx="4" fill="#E8B597" />
            </svg>
          </div>
        </div>

        {/* Right smaller card */}
        <div className="bg-[#FAE4D4] rounded-[2.5rem] p-8 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-slate-800 font-bold mb-4">자동화 시스템 건강도</h3>
            <div className="flex items-center justify-between">
              <div className="text-6xl font-extrabold text-[#111] flex items-start">
                100<span className="text-3xl ml-1">%</span>
              </div>
              
              {/* CSS Gauge indicating 100% */}
              <div className="relative w-20 h-20">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path className="text-white/40" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" strokeDasharray="100, 100" />
                  <path className="text-[#E7A676]" strokeWidth="3" strokeDasharray="100, 100" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
          
          <div>
            <p className="text-sm text-slate-700 font-medium leading-relaxed mb-6">
              현재 인스타그램 자동 발행 스케줄러가 <strong className="text-emerald-600">활성(Active)</strong> 상태입니다. 매일 오전 8시에 구동됩니다.
            </p>
            <div className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm hover:shadow-md transition">
              <span className="text-xs font-bold text-slate-600 w-3/4 leading-snug">에이전트 로그 확인하기</span>
              <div className="w-8 h-8 rounded-full bg-[#EA9D62] flex items-center justify-center text-white cursor-pointer hover:scale-105 transition">
                <Play size={12} fill="currentColor" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
        
        {/* Bottom Left: Bar Chart */}
        <div className="bg-white rounded-[2rem] p-8 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6 text-lg">주간 생성 활동</h3>
          
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-[#1b5d6f] px-3 py-1 rounded-lg text-white font-semibold text-sm">✓</div>
            <div>
              <div className="font-extrabold text-2xl text-slate-800">{drafts.length}</div>
              <div className="text-xs text-slate-400 font-medium">Weekly generation</div>
            </div>
            <div className="ml-auto w-10 h-10 border border-slate-100 rounded-xl flex items-center justify-center text-slate-400">
              <CalIcon size={18} />
            </div>
          </div>

          <div className="flex items-end justify-between h-32 px-2">
            {chartData.map((h, i) => (
              <div key={i} className="flex flex-col items-center gap-3 w-4 cursor-pointer group">
                <div className="w-full h-32 bg-slate-50 rounded-full relative flex items-end overflow-hidden group-hover:bg-slate-100 transition">
                  <div className="w-full bg-[#20839e] rounded-full transition-all group-hover:bg-[#1b5d6f]" style={{ height: `${h}%` }}></div>
                </div>
                <span className="text-[10px] font-bold text-slate-400">
                  {chartLabels[i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Middle: TOP performers -> Recent Drafts */}
        <div className="bg-white rounded-[2rem] p-8 shadow-sm overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800 text-lg">최근 생성된 대본 (검수)</h3>
            <span className="text-xs font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded">View All</span>
          </div>
          
          <div className="flex flex-col gap-4 flex-1">
            {recentDrafts.length === 0 ? (
              <div className="text-center text-slate-400 text-sm py-10">데이터가 없습니다.</div>
            ) : (
              recentDrafts.map((draft, idx) => (
                <Link key={idx} href={`/draft/${draft.id}`}>
                  <div className="flex items-center gap-4 group cursor-pointer hover:bg-slate-50 p-2 -mx-2 rounded-xl transition">
                    <div className="w-12 h-12 rounded-xl shadow-sm bg-slate-800 border-2 border-slate-100 overflow-hidden" 
                         style={{ backgroundImage: `url(${draft.slides[0]?.imageUrl})`, backgroundSize: 'cover' }}>
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <div className="font-bold text-slate-800 text-sm truncate">{draft.originalTitle}</div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[10px] text-slate-400 font-semibold">{draft.slides.length}장 구성</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                      </div>
                    </div>
                    <div className="ml-auto text-slate-300 group-hover:text-blue-500 transition">
                      <ChevronRight size={20} />
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>

        {/* Bottom Right: Targeting Map -> Context Info Map */}
        <div className="bg-white rounded-[2rem] p-8 shadow-sm relative">
          <h3 className="font-bold text-slate-800 mb-6 text-lg">주요 타겟 (Google News)</h3>
          <div className="w-full h-44 relative mt-4">
            <svg viewBox="0 0 200 100" className="w-full h-full text-slate-100 fill-current">
               <path d="M10,30 Q30,10 50,30 T90,30 T130,50 T170,20 T190,40" stroke="currentColor" strokeWidth="20" strokeLinecap="round" strokeDasharray="2 6"/>
               <path d="M20,60 Q40,40 60,70 T100,50 T140,80 T180,60" stroke="currentColor" strokeWidth="20" strokeLinecap="round" strokeDasharray="2 6"/>
            </svg>
            
            <div className="absolute top-10 left-10">
              <div className="w-8 h-8 rounded-full bg-[#1b5d6f]/20 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-[#1b5d6f] animate-pulse"></div>
              </div>
            </div>
            <div className="absolute top-20 right-10">
              <div className="w-8 h-8 rounded-full bg-[#1b5d6f]/20 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-[#1b5d6f]"></div>
              </div>
            </div>

            {/* Tooltip mimicking the Poland one */}
            <div className="absolute top-8 left-1/2 bg-white shadow-lg rounded-xl p-2 flex items-center gap-3 border border-slate-50 z-10 w-44 pointer-events-none">
              <div className="w-10 h-8 bg-blue-100 rounded flex items-center justify-center font-bold text-blue-600">
                KR
              </div>
              <div className="leading-tight">
                <div className="font-bold text-slate-800 text-[10px]">South Korea (Economy)</div>
                <div className="text-[10px] text-slate-500 font-semibold">RSS <span className="text-emerald-500">Active</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
