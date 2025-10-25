import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { FaPlus, FaHistory, FaUserCircle, FaCommentDots, FaRobot, FaUser, FaBars } from "react-icons/fa";

export default function Sidebar() {
  const [width, setWidth] = useState(250);
  const [collapsed, setCollapsed] = useState(false);
  const [resizing, setResizing] = useState(false);
  const [activeItem, setActiveItem] = useState("Новый чат");
  const [searchText, setSearchText] = useState("");
  const startXRef = useRef(0);
  const startWidthRef = useRef(0);
  const sidebarRef = useRef();

  const menuItems = [
    { label: "Новый чат", icon: <FaPlus /> },
    { label: "История 1", icon: <FaUser />, unread: 2 },
    { label: "История 2", icon: <FaRobot />, unread: 5 },
  ];

  const handleMouseDown = (e) => {
    e.preventDefault();
    setResizing(true);
    startXRef.current = e.clientX;
    startWidthRef.current = sidebarRef.current.offsetWidth;
  };

  useEffect(() => {
    if (!resizing) return;

    const handleMouseMove = (e) => {
      const newWidth = startWidthRef.current + e.clientX - startXRef.current;
      if (newWidth >= 200 && newWidth <= 400) setWidth(newWidth);
    };

    const handleMouseUp = () => setResizing(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [resizing]);

  const toggleCollapsed = () => setCollapsed((prev) => !prev);

  const filteredItems = menuItems.filter((item) =>
    item.label.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <aside
      ref={sidebarRef}
      className="relative flex flex-col backdrop-blur-xl bg-white/5 border-r border-white/20 shadow-lg transition-all duration-300 overflow-hidden"
      style={{ width: collapsed ? 64 : width }}
    >
      {/* Toggle button */}
      <div
        className="flex justify-end p-2 cursor-pointer text-white/80 hover:text-white transition-colors duration-300"
        onClick={toggleCollapsed}
      >
        <FaBars size={20} />
      </div>

      {/* Заголовок Chat */}
      {!collapsed && (
        <div className="flex items-center justify-center mb-6">
          <div className="relative group">
            {/* Светящееся свечение вокруг иконки */}
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 via-pink-500 to-yellow-400 blur-2xl opacity-50 group-hover:opacity-80 transition-all duration-500 rounded-full scale-110" />
            
            {/* Сама иконка */}
            <FaCommentDots
              className="relative text-6xl text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]
                         transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
            />
          </div>
        </div>
      )}

      {/* Поиск */}
      {!collapsed && (
        <div className="px-3 mb-3">
          <input
            type="text"
            placeholder="Поиск..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-white/10 text-white placeholder-white/50 outline-none focus:ring-1 focus:ring-blue-400 transition-all duration-300"
          />
        </div>
      )}

      {/* Меню */}
      <nav className="flex-1 space-y-2 overflow-hidden px-1">
        {filteredItems.map((item) => {
          const isActive = activeItem === item.label;
          return (
            <div key={item.label} className="relative group">
              <button
                onClick={() => setActiveItem(item.label)}
                className={`flex items-center justify-center w-full p-3 rounded-xl transition-all duration-300
                  ${isActive ? "bg-blue-500/30 scale-[1.05]" : "bg-white/5 hover:bg-white/20"}
                `}
              >
                <span className="text-2xl text-white">{item.icon}</span>
              </button>
              {!collapsed && (
                <span className="absolute left-16 top-1/2 -translate-y-1/2 px-2 py-1 rounded-md bg-black/60 text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.label}
                </span>
              )}
              {/* Уведомление */}
              {!collapsed && item.unread > 0 && (
                <span className="absolute top-2 right-2 bg-red-500 text-xs text-white rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {item.unread}
                </span>
              )}
            </div>
          );
        })}
      </nav>

      {/* Разделитель */}
      {!collapsed && <div className="my-4 border-t border-white/10" />}

      {/* Профиль */}
      <div className="flex items-center gap-3 mt-auto p-2 rounded-xl hover:bg-white/10 transition-all duration-300 cursor-pointer justify-center">
        <Link to="/user" className="flex items-center gap-3 w-full">
          <FaUserCircle className="text-3xl text-white/70" />
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-white/90 font-medium">Имя пользователя</span>
              <span className="text-white/50 text-sm">Онлайн</span>
            </div>
          )}
        </Link>
      </div>

      {/* Resize handle */}
      {!collapsed && (
        <div
          className="absolute top-0 right-0 h-full w-2 cursor-col-resize hover:bg-white/20 z-50"
          onMouseDown={handleMouseDown}
        />
      )}
    </aside>
  );
}
