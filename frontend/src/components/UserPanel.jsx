import { useState } from "react";
import { Settings, LogOut } from "lucide-react";

export default function UserPanel() {
  const [online, setOnline] = useState(true);

  return (
    <aside className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 flex flex-col p-6 relative overflow-hidden rounded-3xl shadow-2xl backdrop-blur-[30px] border border-white/10 bg-black/40 transition-all duration-300 z-50">

      {/* Градиентный фон с анимацией */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-purple-800 via-pink-700 to-orange-600 bg-[length:400%_400%] animate-gradient-bg rounded-3xl opacity-70"></div>

      {/* Аватар и статус */}
      <div className="flex flex-col items-center mb-6 animate-fadeIn">
        <div className="relative">
          <img
            src="/user.jpg"
            alt="avatar"
            className="w-20 h-20 rounded-full border-2 border-white/20 shadow-lg animate-bounceSlow"
          />
          <span
            className={`absolute bottom-0 right-0 w-5 h-5 rounded-full border-2 border-white ${
              online ? "bg-green-400 animate-pulseFast" : "bg-gray-400"
            }`}
          />
        </div>
        <div className="flex flex-col items-center mt-3">
          <span className="text-white font-semibold text-xl animate-textGlow">Пользователь</span>
          <span className="text-white/50 text-sm animate-textGlow"> {online ? "Онлайн" : "Не в сети"} </span>
        </div>
      </div>

      {/* Информация */}
      <p className="text-white/60 text-sm mb-6 text-center animate-fadeIn delay-200">
        Здесь отображается профиль пользователя, настройки и быстрые действия.
      </p>

      {/* Кнопки действий */}
      <div className="flex flex-col gap-3">
        <button className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white/90 hover:text-white transition-all duration-300 shadow-sm backdrop-blur-sm animate-bounceButton">
          <Settings size={20} /> Настройки
        </button>
        <button className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-red-500/30 text-white/90 hover:text-white transition-all duration-300 shadow-sm backdrop-blur-sm animate-bounceButton delay-100">
          <LogOut size={20} /> Выйти
        </button>
      </div>

      {/* Анимации */}
      <style>{`
        @keyframes gradient-bg {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-bg { animation: gradient-bg 20s ease infinite; }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.2); opacity: 1; }
        }
        .animate-pulseFast { animation: pulse 1.2s ease-in-out infinite; }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounceSlow { animation: bounce 4s ease-in-out infinite; }
        .animate-bounceButton { animation: bounce 2s ease-in-out infinite; }

        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 1s ease forwards; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-100 { animation-delay: 0.1s; }

        @keyframes textGlow {
          0%, 100% { text-shadow: 0 0 8px rgba(255,255,255,0.4); }
          50% { text-shadow: 0 0 16px rgba(255,255,255,0.8); }
        }
        .animate-textGlow { animation: textGlow 2s ease-in-out infinite; }
      `}</style>
    </aside>
  );
}
