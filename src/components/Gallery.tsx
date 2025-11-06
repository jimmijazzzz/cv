import { Camera } from 'lucide-react';

const stamps = [
  { country: 'Kazachstan', rotation: -5, top: '10%', left: '15%' },
  { country: 'Bałkany', rotation: 8, top: '60%', left: '70%' },
  { country: 'Tadżykistan', rotation: -3, top: '40%', left: '40%' },
  { country: 'Niemcy', rotation: 12, top: '75%', left: '20%' },
  { country: 'Turcja', rotation: -6, top: '20%', left: '70%' },
  { country: 'Czarnobyl', rotation: 5, top: '85%', left: '60%' },
];

const images = [
  { src: '/kazachstan.jpg', alt: 'Kazachstan – widok gór' },
  { src: '/Bałkany.jpg', alt: 'Bałkany – krajobraz' },
  { src: '/tadzikistan.jpg', alt: 'Tadżykistan – góry' },
  { src: '/niemcy.jpg', alt: 'Niemcy – formacje skalne' },
  { src: '/turcja.jpg', alt: 'Turcja – Kapadocja' },
  { src: '/czarnobyl.jpg', alt: 'Czarnobyl – tablica miasta' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 sm:py-24 px-6 sm:px-8 md:px-16 lg:px-24 bg-[#5e422e] relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-30 mix-blend-overlay"
        style={{
          backgroundImage: "url('/word.svg')",
          backgroundRepeat: 'no-repeat',
          backgroundSize: '1400px',
          backgroundPosition: 'left -150px bottom -120px',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex items-center gap-3 mb-12">
          <Camera className="w-8 h-8 text-[#cfae75]" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#cfae75]">
            Galeria podróżnicza
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-3 sm:gap-4 relative">
          {images.map((img, index) => (
            <div
              key={img.src}
              className="relative aspect-square bg-[#997049]/30 rounded-lg overflow-hidden group cursor-pointer shadow-sm hover:shadow-lg transition-shadow border border-[#cfae75]/20"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110 md:group-hover:scale-125"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#5e422e]/60 to-transparent opacity-40 group-hover:opacity-10 transition-opacity duration-300" />

              {stamps[index] && (
                <div
                  className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    top: stamps[index].top,
                    left: stamps[index].left,
                    transform: `rotate(${stamps[index].rotation}deg) translate(-50%, -50%)`,
                  }}
                >
                  <div className="bg-red-600/90 text-white px-4 py-1.5 rounded border-2 border-red-800 font-mono text-sm whitespace-nowrap backdrop-blur-sm transform transition-transform duration-300 group-hover:scale-110">
                    {stamps[index].country}
                  </div>
                </div>
              )}

              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#cfae75] transition-colors duration-300 rounded-lg" />
            </div>
          ))}
        </div>

        <p className="text-center text-neutral-400 mt-8 italic">
          Galeria zdjęć z wypraw - każde miejsce to nowa historia do opowiedzenia
        </p>
      </div>
    </section>
  );
}
