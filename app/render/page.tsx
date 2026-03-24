import { getDraft } from "@/lib/db";

export default async function RenderLayout({ searchParams }: { searchParams: { id?: string } }) {
  const id = searchParams.id;
  if (!id) return <div className="p-10 text-3xl">No ID provided</div>;
  
  const draft = await getDraft(id);
  if (!draft) return <div className="p-10 text-3xl">Draft not found</div>;

  return (
    <div className="flex flex-col items-center bg-gray-100 min-h-screen pt-10 pb-10 gap-10">
      {draft.slides.map((slide, index) => (
        <div 
          key={index} 
          id={`slide-${index}`} 
          className="slide-container relative w-[1080px] h-[1350px] bg-slate-900 overflow-hidden shadow-2xl flex flex-col justify-end p-16 font-sans"
          style={{ backgroundImage: `url(${slide.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          {/* Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 z-0"></div>
          
          <div className="relative z-10 text-white flex flex-col gap-8 mb-16">
            <div className="text-blue-400 font-bold text-4xl tracking-widest uppercase shadow-black drop-shadow-md">
              {index === 0 ? "EcoCard News" : `Step ${index}`}
            </div>
            <h1 className="text-7xl font-extrabold leading-tight drop-shadow-2xl break-keep">
              {slide.title}
            </h1>
            {slide.content && (
              <p className="text-4xl text-gray-200 leading-snug drop-shadow-xl whitespace-pre-line break-keep font-medium">
                {slide.content}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
