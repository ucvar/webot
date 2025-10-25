import { useState, useRef } from "react";

export default function MessageInput({ userId, onNewMessage, setIsTyping }) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showFAQ, setShowFAQ] = useState(false);

  const typingTimeout = useRef(null);
  const faqTimeout = useRef(null);

  const faqQuestions = [
    "Какую задачу решает банк?",
    "Что входит в комплекс финансовых услуг?",
    "Как обеспечивается безопасность средств?",
    "Какие кредитные продукты доступны?",
    "Что такое принцип одного окна?"
  ];

  const resetFAQTimer = () => {
    clearTimeout(faqTimeout.current);
    setShowFAQ(false);
    faqTimeout.current = setTimeout(() => setShowFAQ(true), 5000);
  };

  const handleChange = (e) => {
    setInput(e.target.value);

    if (typeof setIsTyping === "function") {
      setIsTyping(true);

      if (typingTimeout.current) clearTimeout(typingTimeout.current);

      typingTimeout.current = setTimeout(() => {
        setIsTyping(false);
        resetFAQTimer();
      }, 1500);

      setShowFAQ(false); // прячем FAQ пока пользователь печатает
    }
  };

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    if (typeof onNewMessage !== "function") return;

    onNewMessage({ id: Date.now(), text, role: "user" });
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId.toString(), text }),
      });

      const data = await res.json();
      onNewMessage({ id: Date.now() + 1, text: data.answer?.text || "Ответ отсутствует.", role: "bot" });
    } catch (err) {
      onNewMessage({ id: Date.now() + 2, text: "⚠️ Ошибка связи с сервером.", role: "system" });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const isActive = input.trim().length > 0 && !loading;

  return (
    <form
      onSubmit={handleSubmit}
      className="relative border-t border-white/20 bg-white/5 backdrop-blur-2xl p-4 flex justify-center shadow-inner overflow-visible"
    >
      {/* Декоративный фон */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/5 via-white/0 to-white/5 animate-pulse-slow"></div>
      <div className="absolute top-1 left-1 w-1 h-1 bg-white/20 rounded-full animate-float-slow"></div>
      <div className="absolute top-2 right-2 w-1 h-1 bg-white/10 rounded-full animate-float"></div>
      <div className="absolute bottom-1 left-1/3 w-2 h-2 bg-white/5 rounded-full animate-float-slower"></div>

      {/* Основное поле */}
      <div className="flex items-center w-full max-w-3xl bg-white/10 border border-white/20 rounded-3xl px-4 py-2 shadow-lg focus-within:ring-2 focus-within:ring-white/30 transition-all duration-300 relative z-10 backdrop-blur-lg">
        <input
          type="text"
          value={input}
          onChange={handleChange}
          placeholder={loading ? "⏳ Отправка..." : "Введите сообщение..."}
          className="flex-1 bg-transparent outline-none text-white placeholder-white/50 text-sm md:text-base"
          disabled={loading}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
        />

        <button
          type="submit"
          disabled={!isActive}
          className={`ml-3 px-5 py-2 rounded-full text-white font-semibold shadow-lg relative transition-all duration-300 
            ${isActive
              ? "bg-gradient-to-r from-blue-500/50 via-blue-400/40 to-blue-500/30 animate-button-active hover:scale-[1.08] hover:shadow-2xl"
              : "bg-blue-500/20 cursor-not-allowed opacity-50"
            }`}
        >
          {loading ? "…" : "⏎"}
        </button>

        {/* FAQ */}
        {showFAQ && (
          <div className="absolute -top-80 right-0 w-96 p-5 rounded-xl backdrop-blur-lg bg-white/10 border border-white/20 text-white shadow-2xl transition-all duration-500 animate-slide-in-left z-50">
            <h3 className="font-semibold mb-3 text-lg">Можете спросить:</h3>
            <div className="flex flex-col gap-3">
              {faqQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setInput(q);
                    setShowFAQ(false); // скрываем FAQ после вставки
                  }}
                  className="text-sm text-white bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition-colors text-left font-medium"
                  title="Нажмите, чтобы вставить вопрос"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

      </div>

      <style>{`
        @keyframes pulse-slow { 0%,100%{opacity:0.7}50%{opacity:1} }
        @keyframes float {0%,100%{transform:translateY(0);opacity:0.6}50%{transform:translateY(-4px);opacity:1}}
        @keyframes float-slow {0%,100%{transform:translateY(0);opacity:0.5}50%{transform:translateY(-6px);opacity:1}}
        @keyframes float-slower {0%,100%{transform:translateY(0);opacity:0.4}50%{transform:translateY(-8px);opacity:1}}
        @keyframes button-active {0%,100%{transform:scale(1);box-shadow:0 0 15px rgba(59,130,246,0.5);}50%{transform:scale(1.08);box-shadow:0 0 35px rgba(59,130,246,0.7);}}
        @keyframes slide-in-left {0%{opacity:0;transform:translateX(-20px);}100%{opacity:1;transform:translateX(0);} }
        .animate-pulse-slow{animation:pulse-slow 4s ease-in-out infinite;}
        .animate-float{animation:float 4s ease-in-out infinite;}
        .animate-float-slow{animation:float-slow 6s ease-in-out infinite;}
        .animate-float-slower{animation:float-slower 8s ease-in-out infinite;}
        .animate-button-active{animation:button-active 2s ease-in-out infinite;}
        .animate-slide-in-left{animation:slide-in-left 0.5s ease-out forwards;}
      `}</style>
    </form>
  );
}
