import { FadeIn, StaggerContainer, StaggerItem } from "./Animation/FadeIn";
import { BookOpen, MonitorPlay, Briefcase } from "lucide-react";

const streams = [
  {
    id: "pcmb",
    title: "PCMB",
    fullForm: "Physics, Chemistry, Mathematics, Biology",
    description:
      "For aspiring medical professionals and scientists. A rigorous curriculum designed to build a strong foundation in the life sciences and analytical thinking.",
    icon: <BookOpen className="w-8 h-8 text-accent" />,
    colSpan: "col-span-1",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "pcmc",
    title: "PCMC",
    fullForm: "Physics, Chemistry, Mathematics, Computer Science",
    description:
      "Geared towards future engineers and tech innovators. Focuses on logical reasoning, algorithms, and the core principles of the digital world.",
    icon: <MonitorPlay className="w-8 h-8 text-accent" />,
    colSpan: "col-span-1",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ceba",
    title: "CEBA",
    fullForm: "Commerce, Economics, Business Studies, Accountancy",
    description:
      "The ultimate pathway for future entrepreneurs, finance professionals, and business leaders. Master the art of commerce and economic strategy in a dynamic environment.",
    icon: <Briefcase className="w-8 h-8 text-accent" />,
    colSpan: "col-span-1 md:col-span-2",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  },
];

export function StreamsGrid() {
  return (
    <section className="py-32 px-4 bg-black relative">
      <div className="max-w-6xl mx-auto">
        <FadeIn className="mb-16 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Discover Your Path
          </h2>
          <p className="text-muted text-lg md:text-xl max-w-2xl font-light">
            Choose from our specialized streams designed to propel you towards your dream career. Excellence awaits in every discipline.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-min">
          {streams.map((stream) => (
            <StaggerItem
              key={stream.id}
              className={`group relative overflow-hidden rounded-[32px] bg-black/40 backdrop-blur-md border border-white/10 transition-all duration-500 hover:border-[#007AFF] hover:shadow-[0_0_30px_rgba(0,122,255,0.3)] hover:scale-[1.03] ${stream.colSpan}`}
            >
              <div className="flex flex-col h-full min-h-[400px]">
                <div className="p-10 flex-1 z-20 relative">
                  <div className="bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 backdrop-blur-xl border border-white/10 group-hover:scale-110 transition-transform duration-500 ease-out">
                    {stream.icon}
                  </div>
                  <h3 className="text-3xl font-bold mb-2 text-foreground">
                    {stream.title}
                  </h3>
                  <div className="text-accent text-sm font-medium tracking-wide uppercase mb-6">
                    {stream.fullForm}
                  </div>
                  <p className="text-muted leading-relaxed font-light text-lg">
                    {stream.description}
                  </p>
                </div>
                
                {/* Decorative background image with gradient overlay */}
                <div className="absolute inset-x-0 bottom-0 h-2/3 z-10 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-10" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={stream.image}
                    alt={stream.title}
                    className="w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-700 ease-out"
                  />
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
