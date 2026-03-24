import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import TopNav from "@/components/TopNav";

export const metadata: Metadata = {
  title: "EcoCard-AutoBot",
  description: "AI-powered Instagram Economy News Automation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      {/* 
        Matches the dark teal/slate background of the reference image.
        Uses #59737D as the primary background color. 
      */}
      <body className={`antialiased bg-[#59737D] text-slate-800 p-3 h-screen flex overflow-hidden font-sans`}>
        <Sidebar />
        <div className="flex-1 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col mr-1 my-1 relative">
          <TopNav />
          <main className="flex-1 overflow-y-auto p-10 bg-slate-50/30">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
