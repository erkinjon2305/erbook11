import React from 'react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#4A1C1C] font-sans">
      {/* Basic Header Placeholder */}
      <header className="bg-[#4A1C1C] text-white py-4 px-6 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold tracking-tight">
          Er<span className="text-[#D4AF37]">Book</span>
        </h1>
        <nav className="space-x-4">
          <a href="#" className="hover:text-[#D4AF37] transition-colors">Catalog</a>
          <a href="#" className="hover:text-[#D4AF37] transition-colors">About</a>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">
          Online Kitob Do'koni
        </h2>
        <p className="text-lg md:text-xl text-[#6D4C41] mb-10 max-w-2xl mx-auto">
          O'zbekistondagi eng zamonaviy va boy kitob do'koni. Barcha turdagi kitoblar: bosma, elektron va audio.
        </p>

        <div className="flex justify-center gap-4">
          <button className="bg-[#4A1C1C] text-[#D4AF37] px-8 py-3 rounded-md font-semibold hover:bg-[#5D2626] transition-colors border border-[#D4AF37]">
            Xaridni boshlash
          </button>
          <button className="bg-white text-[#4A1C1C] px-8 py-3 rounded-md font-semibold hover:bg-stone-100 transition-colors border border-stone-200">
            Yangi asarlar
          </button>
        </div>

        {/* Featured Section Placeholder */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-stone-100">
            <div className="text-[#D4AF37] text-3xl mb-4">📚</div>
            <h3 className="text-xl font-bold mb-2">Katta tanlov</h3>
            <p className="text-stone-600">Barcha janrdagi o'zbek va jahon adabiyoti durlari.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-stone-100">
            <div className="text-[#D4AF37] text-3xl mb-4">🚚</div>
            <h3 className="text-xl font-bold mb-2">Tezkor yetkazib berish</h3>
            <p className="text-stone-600">Butun O'zbekiston bo'ylab eng qisqa muddatlarda.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-stone-100">
            <div className="text-[#D4AF37] text-3xl mb-4">🎧</div>
            <h3 className="text-xl font-bold mb-2">Audio kitoblar</h3>
            <p className="text-stone-600">Sevimli asarlaringizni istalgan joyda tinglang.</p>
          </div>
        </div>
      </main>

      <footer className="mt-auto border-t border-stone-200 py-8 text-center text-stone-500">
        <p>&copy; 2026 ErBook. Barcha huquqlar himoyalangan.</p>
      </footer>
    </div>
  );
}
