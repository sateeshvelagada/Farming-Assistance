import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Globe, Check } from 'lucide-react';

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-[#255946] bg-[#f6f5f2] hover:bg-[#ece9e0] rounded-lg border border-[#e4dfd3] transition-colors cursor-pointer"
        aria-expanded={isOpen}
      >
        <Globe className="w-4 h-4 text-[#49a760]" />
        <span>{language === 'en' ? 'English' : 'తెలుగు'}</span>
        <span className="text-xs text-[#68746f]">▾</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-36 rounded-xl bg-white shadow-lg ring-1 ring-black/5 z-50 py-1 overflow-hidden border border-[#e4dfd3]">
          <button
            onClick={() => {
              setLanguage('en');
              setIsOpen(false);
            }}
            className={`w-full flex items-center justify-between px-4 py-2.5 text-sm text-left transition-colors cursor-pointer ${
              language === 'en'
                ? 'bg-[#fdf5e2] text-[#255946] font-bold'
                : 'text-[#1f2c27] hover:bg-[#f6f5f2]'
            }`}
          >
            <span>English</span>
            {language === 'en' && <Check className="w-4 h-4 text-[#49a760]" />}
          </button>

          <button
            onClick={() => {
              setLanguage('te');
              setIsOpen(false);
            }}
            className={`w-full flex items-center justify-between px-4 py-2.5 text-sm text-left transition-colors cursor-pointer ${
              language === 'te'
                ? 'bg-[#fdf5e2] text-[#255946] font-bold'
                : 'text-[#1f2c27] hover:bg-[#f6f5f2]'
            }`}
          >
            <span>తెలుగు</span>
            {language === 'te' && <Check className="w-4 h-4 text-[#49a760]" />}
          </button>
        </div>
      )}
    </div>
  );
};
