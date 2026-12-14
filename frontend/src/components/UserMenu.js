import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const UserMenu = ({ isOpen, onClose, onNavigate }) => {
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    onClose();
  };

  const handleNavigation = (page) => {
    onNavigate(page);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="absolute left-0 z-50 w-64 mt-2 overflow-hidden border shadow-2xl top-full bg-black/80 backdrop-blur-xl rounded-2xl border-white/20">
      <div className="p-4 border-b border-white/20 bg-gradient-to-r from-blue-600/20 to-purple-600/20">
        <div className="font-medium text-white">
          {user?.first_name} {user?.last_name}
        </div>
        <div className="text-sm text-gray-300">{user?.phone_number}</div>
      </div>

      <div className="py-2">
        <button
          onClick={() => handleNavigation("team-intro")}
          className="w-full px-4 py-3 text-right text-white transition-all duration-200 hover:bg-white/10 backdrop-blur-sm"
        >
          <span className="ml-3 text-lg">🏆</span>
          معرفی تیم
        </button>

        <button
          onClick={() => handleNavigation("main")}
          className="w-full px-4 py-3 text-right text-white transition-all duration-200 hover:bg-white/10 backdrop-blur-sm"
        >
          <span className="ml-3 text-lg">📊</span>
          تحلیل رتبه
        </button>

        <button
          onClick={() => handleNavigation("personality")}
          className="w-full px-4 py-3 text-right text-white transition-all duration-200 hover:bg-white/10 backdrop-blur-sm"
        >
          <span className="ml-3 text-lg">🧠</span>
          تست شخصیت‌شناسی
        </button>

        <button
          onClick={() => handleNavigation("history")}
          className="w-full px-4 py-3 text-right text-white transition-all duration-200 hover:bg-white/10 backdrop-blur-sm"
        >
          <span className="ml-3 text-lg">📈</span>
          تاریخچه تحلیل‌ها
        </button>

        <button
          onClick={() => handleNavigation("profile")}
          className="w-full px-4 py-3 text-right text-white transition-all duration-200 hover:bg-white/10 backdrop-blur-sm"
        >
          <span className="ml-3 text-lg">⚙️</span>
          تنظیمات حساب
        </button>

        <hr className="my-2 border-white/20" />

        <button
          onClick={handleLogout}
          className="w-full px-4 py-3 text-right text-red-300 transition-all duration-200 hover:bg-red-500/20 backdrop-blur-sm"
        >
          <span className="ml-3 text-lg">🚪</span>
          خروج
        </button>
      </div>
    </div>
  );
};

export default UserMenu;
