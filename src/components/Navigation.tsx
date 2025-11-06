import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O mnie', href: '#about' },
    { name: 'Doświadczenie', href: '#experience' },
    { name: 'Kierunki', href: '#destinations' },
    { name: 'Galeria', href: '#gallery' },
    { name: 'Kontakt', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#5e422e]/95 border-[#cfae75]/40 backdrop-blur-md shadow-lg'
          : 'bg-gradient-to-b from-[#5e422e]/90 to-[#997049]/80 border-[#cfae75]/30 backdrop-blur-md shadow-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-16 lg:px-24 py-4">
        <div className="flex justify-between md:justify-center items-center">

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 py-2 rounded-lg transition-all duration-300 font-medium text-sm ${
                  scrolled
                    ? 'text-[#cfae75] hover:bg-[#9e3630]/30 hover:text-white'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Zamknij menu nawigacji' : 'Otwórz menu nawigacji'}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
          >
            {isOpen ? (
              <X className={`w-6 h-6 transition-colors ${scrolled ? 'text-white' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 transition-colors ${scrolled ? 'text-white' : 'text-white'}`} />
            )}
          </button>
        </div>

        {isOpen && (
          <div id="mobile-nav" className="md:hidden absolute top-full left-0 right-0 bg-[#5e422e]/95 backdrop-blur-md border-b border-[#cfae75]/30 shadow-xl animate-[slideDown_0.3s_ease-out]">
            <div className="px-6 py-4 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-4 py-3 rounded-lg text-white hover:bg-white/10 hover:text-white transition-colors font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
