import { Briefcase } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const companies = [
  {
    name: 'Supertramp',
    description: 'Wyjazdy trekkingowe i kulturowe po Azji Centralnej',
  },
  {
    name: 'Matys Travel',
    description: 'Wyjazdy dla koneserów po Azji Centralnej i Bałkanach',
  },
  {
    name: 'Marideo',
    description: 'Pielgrzymki o charakterze duchowo-edukacyjnym do miejsc sakralnych',
  },
  {
    name: 'Wytwórnia Wypraw',
    description: 'Wyprawy przygodowe po Azji Centralnej, Ukrainie, Bałkanach i Turcji',
  },
  {
    name: 'Vero Travel',
    description: 'Wycieczki szkolne oraz jarmarki świąteczne w Polsce i krajach sąsiednich',
  },
  {
    name: 'Fenix Poznań',
    description: 'Wyjazdy edukacyjne i objazdowe po Polsce i Europie Środkowej',
  },
];

export default function Experience() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="py-20 sm:py-24 px-6 sm:px-8 md:px-16 lg:px-24 bg-gradient-to-b from-[#997049] to-[#5e422e] relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay z-0"
        style={{
          backgroundImage: "url('/stemps.svg')",
          backgroundRepeat: 'no-repeat',
          backgroundSize: '1400px',
          backgroundPosition: 'right -120px top -100px',
        }}
      />
      <div className="absolute top-20 left-0 w-72 h-72 bg-[#cfae75] rounded-full blur-3xl opacity-30 -z-10" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <Briefcase className="w-8 h-8 text-[#cfae75]" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Doświadczenie i współpraca
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company, index) => (
            <div
              key={company.name}
              className={`bg-[#5e422e]/60 rounded-xl p-6 border border-[#cfae75]/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                isVisible ? 'animate-[fadeInUp_0.6s_ease-out_forwards]' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-[#9e3630] rounded-lg flex items-center justify-center flex-shrink-0 shadow">
                  <Briefcase className="w-5 h-5 text-[#cfae75]" />
                </div>
                <h3 className="text-xl font-bold text-[#cfae75]">{company.name}</h3>
              </div>
              <p className="text-white/90 leading-relaxed">{company.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
