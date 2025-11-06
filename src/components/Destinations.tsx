import { MapPin } from 'lucide-react';
import { useState } from 'react';

const regions = [
  {
    name: 'Europa Środkowa',
    countries: ['Niemcy', 'Austria', 'Czechy', 'Słowacja', 'Węgry'],
    color: 'from-amber-600 to-yellow-600',
    flag: '🇪🇺',
  },
  {
    name: 'Bałkany',
    countries: [
      'Słowenia', 'Chorwacja', 'Bośnia i Hercegowina', 'Serbia',
      'Czarnogóra', 'Albania', 'Macedonia Północna', 'Kosowo',
      'Bułgaria', 'Rumunia'
    ],
    color: 'from-orange-600 to-amber-700',
    flag: '🏔️',
  },
  {
    name: 'Kraje byłego ZSRR',
    countries: [
      'Ukraina', 'Mołdawia', 'Litwa', 'Łotwa', 'Estonia',
      'Gruzja', 'Armenia', 'Azerbejdżan'
    ],
    color: 'from-stone-600 to-amber-700',
    flag: '🏛️',
  },
  {
    name: 'Azja Centralna',
    countries: ['Kazachstan', 'Kirgistan', 'Uzbekistan', 'Tadżykistan'],
    color: 'from-amber-700 to-orange-600',
    flag: '🏜️',
  },
  {
    name: 'Inne kierunki',
    countries: ['Jordania', 'Maroko'],
    color: 'from-yellow-700 to-stone-700',
    flag: '🌍',
  },
];

export default function Destinations() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="destinations" className="py-20 sm:py-24 px-6 sm:px-8 md:px-16 lg:px-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/destination.png')" }}
        />
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <MapPin className="w-8 h-8 text-[#cfae75]" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Odwiedzone kierunki
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {regions.map((region, index) => (
            <div
              key={region.name}
              className="bg-[#5e422e]/60 rounded-2xl border-2 border-[#cfae75]/30 overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer group"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className={`bg-gradient-to-r ${region.color} p-6 relative overflow-hidden`}>
                <div className="absolute top-0 right-0 text-8xl opacity-20 transform translate-x-4 -translate-y-4">
                  {region.flag}
                </div>
                <h3 className="text-2xl font-bold text-white relative z-10 flex items-center gap-3 drop-shadow">
                  <span className="text-2xl sm:text-3xl">{region.flag}</span>
                  {region.name}
                </h3>
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2">
                  {region.countries.map((country, idx) => (
                    <span
                      key={country}
                      className={`px-3 py-1.5 bg-[#997049]/30 text-white rounded-lg text-sm border border-[#cfae75]/30 transition-all duration-300 ${
                        hoveredIndex === index ? 'bg-gradient-to-r ' + region.color + ' text-white border-transparent scale-110' : ''
                      }`}
                      style={{
                        transitionDelay: hoveredIndex === index ? `${idx * 30}ms` : '0ms',
                      }}
                    >
                      {country}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`h-1 bg-gradient-to-r ${region.color} transform origin-left transition-transform duration-500 ${
                hoveredIndex === index ? 'scale-x-100' : 'scale-x-0'
              }`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
