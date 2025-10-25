import { useRef, useEffect, useState } from "react";
import { Copy, Trash } from "lucide-react";

export default function ChatWindow({ messages, onDelete }) {
  const endRef = useRef(null);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1200);
  };

  return (
    <main className="flex-1 flex flex-col overflow-hidden relative">
      {/* Анимированный градиентный фон */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-purple-800 via-pink-700 to-orange-600 bg-[length:400%_400%] animate-gradient-bg"></div>

      {/* Header */}
      <header className="sticky top-0 z-20 flex items-center justify-center relative backdrop-blur-[35px] bg-white/10 border-b border-white/20 shadow-lg rounded-b-3xl overflow-hidden px-6 py-4">
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/5 via-white/0 to-white/5 blur-xl animate-pulse-slow rounded-b-3xl"></div>
        <div className="absolute top-1 left-1/4 w-1 h-1 bg-white/30 rounded-full animate-float-slow"></div>
        <div className="absolute top-2 right-1/3 w-1 h-1 bg-white/20 rounded-full animate-float-slower"></div>
        <div className="absolute bottom-1/2 left-1/3 w-1 h-1 bg-white/10 rounded-full animate-float"></div>
        <h1 className="relative z-10 text-transparent font-extrabold text-xl md:text-2xl tracking-wide bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] animate-text-glow">
          Nexa Bank
        </h1>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent relative">
        {messages.map((msg) => {
          const isUser = msg.role === "user";
          const isBot = msg.role === "bot";
          return (
            <div
              key={msg.id}
              className={`flex ${isUser ? "justify-end" : "justify-start"} transition-all duration-300`}
            >
              <div
                className={`relative px-5 py-3 rounded-3xl max-w-2xl w-full md:w-3/4 shadow-xl backdrop-blur-[30px] border border-white/10 transition-all duration-500 transform hover:scale-[1.03] hover:shadow-2xl group
                  ${isUser
                    ? "bg-gradient-to-r from-blue-500/40 via-blue-400/20 to-blue-500/10 text-white animate-slide-in-right"
                    : isBot
                    ? "bg-white/10 text-white/90 animate-slide-in-left"
                    : "bg-white/10 text-white/90"
                  }`}
              >
                {/* Overlay */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-white/5 via-white/0 to-white/5 pointer-events-none blur-xl"></div>

                {/* Text */}
                <div className="relative z-10 break-words whitespace-pre-wrap">{msg.text}</div>

                {/* Copy/Delete buttons */}
                <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                  <button
                    onClick={() => handleCopy(msg.text, msg.id)}
                    className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    <Copy size={16} />
                    {copiedId === msg.id && (
                      <span className="absolute -top-6 right-0 text-xs text-white bg-white/10 px-2 py-1 rounded-full animate-fade-up backdrop-blur-sm border border-white/20">
                        Скопировано!
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => onDelete(msg.id)}
                    className="p-1 rounded-full bg-white/10 hover:bg-red-500/30 text-white transition-colors"
                  >
                    <Trash size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {/* Анимации и стили */}
      <style>{`
        /* Gradient background animation */
        @keyframes gradient-bg {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-bg {
          animation: gradient-bg 15s ease infinite;
        }

        /* Floating particles */
        @keyframes float {
          0%,100%{transform:translateY(0);opacity:0.7;}
          50%{transform:translateY(-4px);opacity:1;}
        }
        @keyframes float-slow {
          0%,100%{transform:translateY(0);opacity:0.6;}
          50%{transform:translateY(-6px);opacity:1;}
        }
        @keyframes float-slower {
          0%,100%{transform:translateY(0);opacity:0.5;}
          50%{transform:translateY(-8px);opacity:1;}
        }
        @keyframes pulse-slow {
          0%,100%{opacity:0.8;}50%{opacity:1;}
        }
        @keyframes text-glow {
          0%,100%{text-shadow:0 0 6px rgba(255,255,255,0.3);}50%{text-shadow:0 0 15px rgba(255,255,255,0.5);}
        }
        @keyframes slide-in-left {
          0%{opacity:0;transform:translateX(-20px);}100%{opacity:1;transform:translateX(0);}
        }
        @keyframes slide-in-right {
          0%{opacity:0;transform:translateX(20px);}100%{opacity:1;transform:translateX(0);}
        }
        @keyframes fade-up {
          0%{opacity:0;transform:translateY(4px);}
          15%{opacity:1;transform:translateY(0);}
          85%{opacity:1;transform:translateY(0);}
          100%{opacity:0;transform:translateY(-4px);}
        }

        .animate-fade-up { animation: fade-up 1.2s ease-in-out forwards; }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
        .animate-float-slower { animation: float-slower 8s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }
        .animate-text-glow { animation: text-glow 3s ease-in-out infinite; }
        .animate-slide-in-left { animation: slide-in-left 0.5s ease-out forwards; }
        .animate-slide-in-right { animation: slide-in-right 0.5s ease-out forwards; }

        /* Custom scrollbar */
        .scrollbar-thin::-webkit-scrollbar { width: 8px; }
        .scrollbar-thin::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); border-radius: 9999px; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 9999px; backdrop-filter: blur(4px); transition: background 0.3s; }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.35); }
      `}</style>
    </main>
  );
}
