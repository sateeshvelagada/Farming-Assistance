import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelector } from './LanguageSelector';
import { User } from '../types';
import { Sprout, Menu, X, LogOut, User as UserIcon, PhoneCall } from 'lucide-react';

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
  const { t, language } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#e4dfd3] shadow-xs">
      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Name */}
          <div
            onClick={() => setActiveView(currentUser ? 'dashboard' : 'landing')}
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group min-w-0"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#49a760] flex items-center justify-center text-white shadow-sm group-hover:bg-[#255946] transition-colors shrink-0">
              <Sprout className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <span className="block text-base sm:text-lg md:text-xl font-extrabold text-[#255946] leading-tight truncate max-w-[150px] xs:max-w-[210px] sm:max-w-none tracking-tight">
                {t('platformName')}
              </span>
              <span className="text-[11px] text-[#49a760] font-bold hidden sm:block">
                {t('tagline')}
              </span>
            </div>
          </div>

          {/* Center Nav Links on Desktop */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-extrabold text-[#255946]">
            <button
              onClick={() => setActiveView(currentUser ? 'dashboard' : 'landing')}
              className={`transition-colors cursor-pointer py-1 border-b-2 font-extrabold ${
                activeView === 'landing' || activeView === 'dashboard'
                  ? 'text-[#255946] border-[#f7c35f]'
                  : 'border-transparent text-[#255946]/80 hover:text-[#255946]'
              }`}
            >
              {currentUser ? t('dashboard') : language === 'en' ? 'Home' : 'హోమ్'}
            </button>
            <button
              onClick={() => setActiveView(currentUser ? 'farmer-guide' : 'login')}
              className={`transition-colors cursor-pointer py-1 border-b-2 font-extrabold ${
                activeView === 'farmer-guide'
                  ? 'text-[#255946] border-[#f7c35f]'
                  : 'border-transparent text-[#255946]/80 hover:text-[#255946]'
              }`}
            >
              {t('viewFarmingGuide')}
            </button>
            <button
              onClick={() => setActiveView(currentUser ? 'disease-help' : 'login')}
              className={`transition-colors cursor-pointer py-1 border-b-2 font-extrabold ${
                activeView === 'disease-help'
                  ? 'text-[#255946] border-[#f7c35f]'
                  : 'border-transparent text-[#255946]/80 hover:text-[#255946]'
              }`}
            >
              {t('checkDiseaseFertilizers')}
            </button>
          </nav>

          {/* Right Actions: Language Selector & Auth Controls */}
          <div className="hidden sm:flex items-center gap-3">
            <LanguageSelector />

            {currentUser ? (
              <div className="flex items-center gap-2 pl-2 border-l border-[#e4dfd3]">
                <button
                  onClick={() => setActiveView('dashboard')}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-extrabold text-[#255946] bg-[#f6f5f2] hover:bg-[#ece9e0] border border-[#e4dfd3] transition-colors cursor-pointer"
                >
                  <UserIcon className="w-4 h-4 text-[#49a760]" />
                  <span>{currentUser.name}</span>
                </button>

                <button
                  onClick={onLogout}
                  className="p-2 text-[#68746f] hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                  title={t('logout')}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setActiveView('login')}
                  className="px-4 py-2 text-sm font-extrabold text-[#255946] hover:text-[#49a760] transition-colors cursor-pointer"
                >
                  {t('login')}
                </button>
                <button
                  onClick={() => setActiveView('register')}
                  className="px-5 py-2.5 text-sm font-extrabold text-[#1f2c27] bg-[#f7c35f] hover:bg-[#ebb142] rounded-lg shadow-xs transition-all flex items-center gap-2 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-[#255946]" />
                  <span>{t('register')}</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <LanguageSelector />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#255946] hover:text-[#49a760] focus:outline-none cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-white border-b border-[#e4dfd3] px-4 pt-2 pb-4 space-y-2">
          <div className="pt-2 flex flex-col gap-2">
            {currentUser ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between px-3 py-2 bg-[#f6f5f2] rounded-lg border border-[#e4dfd3]">
                  <span className="font-bold text-[#255946]">{currentUser.name}</span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#49a760]/15 text-[#255946] uppercase">
                    {currentUser.role}
                  </span>
                </div>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-rose-600 font-semibold hover:bg-rose-50 rounded-md cursor-pointer flex items-center gap-2"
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
                  className="w-full py-2.5 text-center font-bold text-[#255946] bg-[#f6f5f2] border border-[#e4dfd3] rounded-lg cursor-pointer"
                >
                  {t('login')}
                </button>
                <button
                  onClick={() => {
                    setActiveView('register');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 text-center font-extrabold text-[#1f2c27] bg-[#f7c35f] rounded-lg cursor-pointer"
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
