import { ChevronLeft } from "lucide-react";

export default function TopNav() {
  return (
    <header className="flex items-center justify-between px-10 py-6 border-b border-slate-100/50">
      <button className="flex items-center gap-3 text-slate-500 font-medium hover:text-slate-800 transition">
        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
          <ChevronLeft size={16} />
        </div>
        <span>Back</span>
      </button>

      <nav className="flex gap-16 font-bold text-sm tracking-wide">
        <button className="text-slate-800 border-b-2 border-slate-800 pb-1">DASHBOARD</button>
        <button className="text-slate-400 hover:text-slate-600 pb-1">INSIGHTS</button>
        <button className="text-slate-400 hover:text-slate-600 pb-1">CHANNELS</button>
      </nav>

      <div className="flex items-center gap-3">
        <div className="flex -space-x-2">
          <img src="https://i.pravatar.cc/100?img=1" className="w-8 h-8 rounded-full border-2 border-white relative z-30" />
          <img src="https://i.pravatar.cc/100?img=2" className="w-8 h-8 rounded-full border-2 border-white relative z-20" />
          <img src="https://i.pravatar.cc/100?img=3" className="w-8 h-8 rounded-full border-2 border-white relative z-10" />
        </div>
        <span className="text-slate-500 text-sm font-medium ml-2">12 members</span>
      </div>
    </header>
  );
}
