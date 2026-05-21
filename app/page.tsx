export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-300 font-sans selection:bg-red-500 selection:text-white">
      {/* Навигация */}
      <nav className="flex justify-between items-center px-10 py-6 border-b border-zinc-800/50">
        <div className="text-xl font-bold text-white tracking-wider">LIRIKA</div>
        <div className="space-x-6 text-sm">
          <a href="#features" className="hover:text-white transition-colors">Функции</a>
          <a href="#media" className="hover:text-white transition-colors">Медиа</a>
          <a href="#buy" className="hover:text-white transition-colors">Купить</a>
        </div>
      </nav>

      {/* Главный блок (Hero) */}
      <section className="flex flex-col items-center justify-center text-center pt-32 px-4">
        <div className="inline-block mb-4 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-400">
          Версия 1.0.0 уже доступна
        </div>
        <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter">
          ДОМИНИРУЙ <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">БЕЗ ПАЛЕВА</span>
        </h1>
        <p className="max-w-2xl text-zinc-400 text-lg mb-10">
          Плавный AimAssist, идеальные обходы античитов и премиальный интерфейс. 
          Lirika создана для тех, кто ценит эстетику и превосходство.
        </p>
        
        <div className="flex gap-4">
          <button className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)]">
            Скачать клиент
          </button>
          <button className="px-8 py-3 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold rounded-lg border border-zinc-800 transition-all">
            Смотреть функции
          </button>
        </div>
      </section>

      {/* Блок с фичами */}
      <section id="features" className="py-32 px-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-zinc-900/50 border border-zinc-800/50 rounded-2xl hover:border-zinc-700 transition-colors">
            <h3 className="text-white font-bold text-xl mb-2">Legit AimAssist</h3>
            <p className="text-sm text-zinc-500">Кинематика настоящей руки, мультипоинты и патч GCD. Ни один античит не докопается.</p>
          </div>
          <div className="p-6 bg-zinc-900/50 border border-zinc-800/50 rounded-2xl hover:border-zinc-700 transition-colors">
            <h3 className="text-white font-bold text-xl mb-2">Clean UI</h3>
            <p className="text-sm text-zinc-500">Никакой каши. Плавные анимации, блюр-эффекты и полная кастомизация тем.</p>
          </div>
          <div className="p-6 bg-zinc-900/50 border border-zinc-800/50 rounded-2xl hover:border-zinc-700 transition-colors">
            <h3 className="text-white font-bold text-xl mb-2">Bypass Everything</h3>
            <p className="text-sm text-zinc-500">Легитные пакеты, безопасные криты и обход Grim, Matrix, Polar из коробки.</p>
          </div>
        </div>
      </section>
    </main>
  );
}