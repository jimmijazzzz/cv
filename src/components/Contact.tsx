import { Mail, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 px-6 sm:px-8 md:px-16 lg:px-24 bg-gradient-to-b from-[#997049] to-[#5e422e] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23d4a574' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Mail className="w-8 h-8 text-[#cfae75]" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-center">
            Kontakt
          </h2>
        </div>

        <p className="text-lg sm:text-xl text-white/90 text-center mb-12 leading-relaxed">
          Masz pytanie, chcesz nawiązać współpracę lub zaprosić mnie do projektu?<br />
          Napisz — z przyjemnością odpowiem!
        </p>

        <form onSubmit={handleSubmit} className="bg-[#5e422e]/60 rounded-2xl p-8 shadow-lg border border-[#cfae75]/30">
          <div className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-[#cfae75] mb-2">
                Imię i nazwisko
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-[#cfae75]/30 bg-white/90 text-stone-900 rounded-lg focus:border-[#9e3630] focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-[#cfae75] mb-2">
                E-mail
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-[#cfae75]/30 bg-white/90 text-stone-900 rounded-lg focus:border-[#9e3630] focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-[#cfae75] mb-2">
                Wiadomość
              </label>
              <textarea
                id="message"
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 border-2 border-[#cfae75]/30 bg-white/90 text-stone-900 rounded-lg focus:border-[#9e3630] focus:outline-none transition-colors resize-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#9e3630] text-white font-semibold py-4 rounded-lg hover:brightness-110 transition-all duration-300 flex items-center justify-center gap-2 group shadow"
            >
              <span>Wyślij wiadomość</span>
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </form>

        <footer className="mt-16 text-center text-[#cfae75]/80 text-sm">
          <p>© 2025 Igor Smoliński - Pilot wycieczek</p>
        </footer>
      </div>
    </section>
  );
}
