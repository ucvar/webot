import { Trash2, Settings } from "lucide-react";

export default function RightPanel() {
  return (
    <aside className="hidden xl:flex w-72 flex-col p-6 backdrop-blur-2xl bg-white/5 border-l border-white/20 shadow-[0_0_25px_rgba(255,255,255,0.05)] overflow-hidden relative">
      
      {/* Светящийся фон и частицы */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/10 via-transparent to-white/5 animate-pulse-slow"></div>
      <div className="absolute top-1 left-1 w-1 h-1 bg-white/15 rounded-full animate-float-slow"></div>
      <div className="absolute bottom-3 right-4 w-1 h-1 bg-white/10 rounded-full animate-float"></div>
      <div className="absolute top-1/2 left-1/3 w-1 h-1 bg-white/20 rounded-full animate-float-slower"></div>
      <div className="absolute top-1/4 right-1/4 w-1 h-1 bg-white/15 rounded-full animate-float-slower"></div>
      <div className="absolute bottom-1/3 left-1/2 w-1 h-1 bg-white/10 rounded-full animate-float-slow"></div>

      {/* Основной контент */}
      <div className="flex-1 overflow-y-auto relative z-10 flex flex-col">
        {/* Заголовок */}
        <div className="font-semibold mb-3 text-white/90 text-lg tracking-wide">
          Справка
        </div>

        {/* Разделитель с подсветкой */}
        <div className="border-b border-white/20 mb-4 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-gradient-to-r from-transparent via-white/40 to-transparent animate-glow-line"></div>

        {/* Описание */}
        <p className="text-sm text-white/60 leading-relaxed mb-5">
          Здесь можно показывать подсказки, контекст или профиль ассистента. Панель выполнена в стеклянной эстетике, с мягкими тенями, динамикой и еле заметными световыми переливами.
        </p>

        {/* Список подсказок */}
        <ul className="space-y-3">
          <li className="group flex items-center gap-2 text-white/60 text-sm hover:text-white transition-all duration-300">
            <span className="group-hover:scale-110 transition-transform">💡</span>
            <span className="group-hover:font-semibold">Горячие клавиши: используйте Ctrl+Enter для отправки</span>
          </li>
          <li className="group flex items-center gap-2 text-white/60 text-sm hover:text-white transition-all duration-300" style={{ animationDelay: "0.1s" }}>
            <span className="group-hover:scale-110 transition-transform">📝</span>
            <span className="group-hover:font-semibold">История чатов: сохраняйте важные сообщения</span>
          </li>
          <li className="group flex items-center gap-2 text-white/60 text-sm hover:text-white transition-all duration-300" style={{ animationDelay: "0.2s" }}>
            <span className="group-hover:scale-110 transition-transform">⚡</span>
            <span className="group-hover:font-semibold">Советы по общению: формулируйте чётко вопросы</span>
          </li>
          <li className="group flex items-center gap-2 text-white/60 text-sm hover:text-white transition-all duration-300" style={{ animationDelay: "0.3s" }}>
            <span className="group-hover:scale-110 transition-transform">🔔</span>
            <span className="group-hover:font-semibold">Профиль ассистента: настройте аватар и имя</span>
          </li>
        </ul>
      </div>

      {/* Нижний блок: аватар + кнопки */}
      <div className="mt-auto flex flex-col gap-4 relative z-10">
        {/* Аватар ассистента */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <img src="/avatar.jpg" alt="avatar" className="w-10 h-10 rounded-full" />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></span>
          </div>
          <div className="flex flex-col">
            <span className="text-white/90 font-medium">Ассистент</span>
            <span className="text-white/50 text-sm">Онлайн</span>
          </div>
        </div>

        {/* Кнопки действий */}
        <button className="flex items-center gap-2 text-sm text-white/80 hover:text-white px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300">
          <Trash2 size={16} /> Очистить историю
        </button>
        <button className="flex items-center gap-2 text-sm text-white/80 hover:text-white px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300">
          <Settings size={16} /> Настройки
        </button>
      </div>

      {/* Стили анимаций */}
      <style>{`
        @keyframes fade-in {
          0% { opacity: 0; transform: translateY(6px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); opacity: 0.7; }
          50% { transform: translateY(-3px); opacity: 1; }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0); opacity: 0.6; }
          50% { transform: translateY(-5px); opacity: 1; }
        }
        @keyframes float-slower {
          0%, 100% { transform: translateY(0); opacity: 0.5; }
          50% { transform: translateY(-7px); opacity: 1; }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 1; }
        }
        @keyframes glow-line {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; filter: blur(1px); }
        }

        .animate-fade-in { animation: fade-in 0.6s ease-out forwards; }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
        .animate-float-slower { animation: float-slower 8s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        .animate-glow-line { animation: glow-line 3s ease-in-out infinite; }
      `}</style>
    </aside>
  );
}
