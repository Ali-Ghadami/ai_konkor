import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import LoginModal from "./LoginModal";
import RegisterModal from "./RegisterModal";
import UserMenu from "./UserMenu";
import PersonalityTest from "./PersonalityTest";
import UserProfile from "./UserProfile";
import AnalysisHistory from "./AnalysisHistory";
import MainContent from "./MainContent";
import TeamIntroduction from "./TeamIntroduction";

const Header = () => {
  const { user, isAuthenticated } = useContext(AuthContext);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [currentPage, setCurrentPage] = useState("team-intro");

  // After successful login, navigate to main content
  useEffect(() => {
    if (isAuthenticated && currentPage === "team-intro") {
      setCurrentPage("main");
    }
  }, [isAuthenticated, currentPage]);

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showUserMenu && !event.target.closest(".user-menu-container")) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showUserMenu]);

  const handleNavigation = (page) => {
    setCurrentPage(page);
  };

  const handleBackToMain = () => {
    if (isAuthenticated) {
      setCurrentPage("main");
    } else {
      setCurrentPage("team-intro");
    }
  };

  // Show different pages based on currentPage
  if (currentPage === "team-intro") {
    return <TeamIntroduction onNavigate={handleNavigation} />;
  }

  if (currentPage === "personality") {
    return <PersonalityTest onBack={handleBackToMain} />;
  }

  if (currentPage === "profile") {
    return <UserProfile onBack={handleBackToMain} />;
  }

  if (currentPage === "history") {
    return <AnalysisHistory onBack={handleBackToMain} />;
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-30 border-b shadow-2xl bg-black/20 backdrop-blur-xl border-white/10">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* سمت راست - تخمین رتبه */}
            <div className="flex items-center">
              <button className="px-6 py-3 font-medium text-white transition-all duration-300 transform shadow-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-2xl hover:scale-105">
                <span className="mr-2">🤖</span>
                تخمین رتبه با هوش مصنوعی
              </button>
            </div>

            {/* سمت چپ - منوی کاربر */}
            <div className="flex items-center space-x-4 space-x-reverse">
              {isAuthenticated ? (
                <>
                  <button
                    onClick={() => handleNavigation("personality")}
                    className="px-4 py-2 text-white transition-all duration-300 transform shadow-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-2xl hover:scale-105"
                  >
                    <span className="mr-2">🧠</span>
                    تست شخصیت‌شناسی
                  </button>
                  <div className="relative user-menu-container">
                    <button
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className="flex items-center px-4 py-2 space-x-2 space-x-reverse font-medium text-white transition-all duration-300 border hover:text-blue-400 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border-white/20"
                    >
                      <span className="text-xl">👤</span>
                      <span>{user?.first_name}</span>
                      <span
                        className="text-sm transition-transform duration-200 transform"
                        style={{
                          transform: showUserMenu
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                        }}
                      >
                        ▼
                      </span>
                    </button>
                    <UserMenu
                      isOpen={showUserMenu}
                      onClose={() => setShowUserMenu(false)}
                      onNavigate={handleNavigation}
                    />
                  </div>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setShowLoginModal(true)}
                    className="px-4 py-2 font-medium text-white transition-all duration-300 border hover:text-blue-400 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border-white/20"
                  >
                    ورود
                  </button>
                  <button
                    onClick={() => setShowRegisterModal(true)}
                    className="px-4 py-2 font-medium text-white transition-all duration-300 transform shadow-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-2xl hover:scale-105"
                  >
                    ثبت‌نام
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <MainContent />

      {/* Modals */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onSwitchToRegister={() => {
          setShowLoginModal(false);
          setShowRegisterModal(true);
        }}
      />
      <RegisterModal
        isOpen={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        onSwitchToLogin={() => {
          setShowRegisterModal(false);
          setShowLoginModal(true);
        }}
      />
    </>
  );
};

export default Header;
