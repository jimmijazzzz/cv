import { useEffect, useState } from 'react';
import { Plane } from 'lucide-react';
import Navigation from './Navigation';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden pt-16 md:pt-0">
      <Navigation />
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('/hero.png')`,
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
      </div>

      <div className="absolute top-8 right-8 opacity-20">
        <svg width="200" height="200" viewBox="0 0 200 200" className="animate-[spin_60s_linear_infinite]">
          <circle cx="100" cy="100" r="80" fill="none" stroke="white" strokeWidth="1" strokeDasharray="5,5" />
          <circle cx="100" cy="100" r="60" fill="none" stroke="white" strokeWidth="1" strokeDasharray="3,3" />
        </svg>
      </div>

      <div className="relative h-full flex flex-col justify-center items-start px-6 sm:px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
        <div className="space-y-4 animate-[fadeIn_1s_ease-out]">
          <div className="flex items-center gap-3 text-white/90">
            <Plane className="w-6 h-6" />
            <span className="text-sm tracking-[0.3em] uppercase font-light">Travel Guide</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight">
            Igor Smoliński
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-white/90 font-light max-w-xl">
            Pilot wycieczek i przewodnik po świecie
          </p>
        </div>

        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1.5 h-2 bg-white/70 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
