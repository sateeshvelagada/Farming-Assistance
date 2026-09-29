import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelector } from './LanguageSelector';
import { User } from '../types';
import { Sprout, Menu, X, LogOut, User as UserIcon } from 'lucide-react';

interface NavbarProps {
  currentUser: User | null;
  activeView: string;
  setActiveView: (view: string) => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  activeView,
  setActiveView,
  onLogout,
}) => {
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Name */}
          <div 
            onClick={() => setActiveView(currentUser ? 'dashboard' : 'landing')}
            className="flex items-center gap-2 sm:gap-3 cursor-pointer group min-w-0"
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:bg-emerald-700 transition-colors shrink-0">
              <Sprout className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <span className="block text-sm sm:text-base md:text-lg font-bold text-gray-900 leading-tight truncate max-w-[140px] xs:max-w-[210px] sm:max-w-none">
                {t('platformName')}
              </span>
              <span className="text-xs text-emerald-600 font-medium hidden sm:block">
                {t('tagline')}
              </span>
            </div>
          </div>

          {/* Right Actions: Language Selector & Auth Controls */}
          <div className="hidden sm:flex items-center gap-3">
            <LanguageSelector />

            {currentUser ? (
              <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
                <button
                  onClick={() => setActiveView('dashboard')}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-gray-800 hover:bg-emerald-50 transition-colors cursor-pointer"
                >
                  <UserIcon className="w-4 h-4 text-emerald-600" />
                  <span className="font-semibold">{currentUser.name}</span>
                </button>

                <button
                  onClick={onLogout}
                  className="p-2 text-gray-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                  title={t('logout')}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveView('login')}
                  className="px-4 py-2 text-sm font-semibold text-emerald-800 hover:text-emerald-900 transition-colors cursor-pointer"
                >
                  {t('login')}
                </button>
                <button
                  onClick={() => setActiveView('register')}
                  className="px-4 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  {t('register')}
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <LanguageSelector />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-600 hover:text-emerald-600 focus:outline-none cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-white border-b border-emerald-100 px-4 pt-2 pb-4 space-y-2">
          <div className="pt-2 flex flex-col gap-2">
            {currentUser ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between px-3 py-2 bg-emerald-50/70 rounded-lg">
                  <span className="font-semibold text-gray-800">{currentUser.name}</span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-800 uppercase">
                    {currentUser.role}
                  </span>
                </div>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-rose-600 font-medium hover:bg-rose-50 rounded-md cursor-pointer flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{t('logout')}</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => {
                    setActiveView('login');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2 text-center font-semibold text-emerald-800 bg-emerald-50 rounded-lg cursor-pointer"
                >
                  {t('login')}
                </button>
                <button
                  onClick={() => {
                    setActiveView('register');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2 text-center font-semibold text-white bg-emerald-600 rounded-lg cursor-pointer"
                >
                  {t('register')}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
