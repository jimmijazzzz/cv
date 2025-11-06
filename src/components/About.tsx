import { Globe2, Languages } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 px-6 sm:px-8 md:px-16 lg:px-24 bg-gradient-to-b from-[#5e422e] to-[#997049] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#997049] rounded-full blur-3xl opacity-30 -z-10" />

      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <Globe2 className="w-8 h-8 text-amber-600" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#cfae75] drop-shadow">O mnie</h2>
        </div>

        <div className="space-y-6">
          <p className="text-lg sm:text-xl text-white/90 leading-relaxed">
            Od ponad dziesięciu lat prowadzę grupy turystyczne po Europie, Bałkanach i Azji Centralnej.
            Łączę doświadczenie organizacyjne z pasją do odkrywania świata, historii i ludzi.
            W pracy cenię dobrą atmosferę, elastyczność i profesjonalizm.
          </p>

          <div className="mt-12 bg-[#5e422e]/60 rounded-2xl p-8 border border-[#cfae75]/40 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <Languages className="w-6 h-6 text-amber-700" />
              <h3 className="text-2xl font-semibold text-[#cfae75]">Znajomość języków</h3>
            </div>

            <div className="flex flex-wrap gap-3 sm:gap-4">
              <div className="flex items-center gap-3 bg-[#997049]/30 px-6 py-3 rounded-lg shadow-sm border border-[#cfae75]/30">
                <span className="text-3xl">🇬🇧</span>
                <span className="text-lg font-medium text-white">Angielski</span>
              </div>
              <div className="flex items-center gap-3 bg-[#997049]/30 px-6 py-3 rounded-lg shadow-sm border border-[#cfae75]/30">
                <span className="text-3xl">🇷🇺</span>
                <span className="text-lg font-medium text-white">Rosyjski</span>
              </div>
              <div className="flex items-center gap-3 bg-[#997049]/30 px-6 py-3 rounded-lg shadow-sm border border-[#cfae75]/30">
                <span className="text-3xl">🇺🇦</span>
                <span className="text-lg font-medium text-white">Ukraiński</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
