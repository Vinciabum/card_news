import { LayoutDashboard, Star, FileText, Settings, CircleDashed } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-24 md:w-28 flex flex-col items-center py-8 bg-transparent text-white justify-between h-full">
      <div className="flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-2 cursor-pointer">
          <CircleDashed size={32} className="text-white" />
          <span className="font-bold text-sm tracking-widest">Circle</span>
        </div>

        <nav className="flex flex-col gap-8 w-full">
          <SidebarItem icon={<div className="w-5 h-5 flex gap-[2px]"><div className="w-[8px] h-full bg-white/70 rounded-sm"/><div className="w-[8px] h-3/4 self-end bg-white/70 rounded-sm"/></div>} label="RATE" />
          <SidebarItem icon={<Star size={24} />} label="OVERVIEW" active />
          <SidebarItem icon={<FileText size={24} />} label="REPORTS" />
          <SidebarItem icon={<Settings size={24} />} label="SETTINGS" />
        </nav>
      </div>

      <div className="w-12 h-12 rounded-xl overflow-hidden mt-auto border-2 border-white/20">
        <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-full h-full object-cover" />
      </div>
    </aside>
  );
}

function SidebarItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`flex flex-col items-center gap-2 cursor-pointer w-full group relative py-3`}>
      {active && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-10 bg-white rounded-r-lg shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
      )}
      <div className={`p-3 rounded-full flex items-center justify-center transition-all ${
        active ? "bg-white text-[#59737D] shadow-lg" : "text-white/60 group-hover:text-white group-hover:bg-white/10"
      }`}>
        {icon}
      </div>
      <span className={`text-[10px] font-semibold tracking-wider ${active ? "text-white" : "text-white/60"}`}>
        {label}
      </span>
    </div>
  );
}
