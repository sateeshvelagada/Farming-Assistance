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
        className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-emerald-900 bg-emerald-50 hover:bg-emerald-100 rounded-lg border border-emerald-200 transition-colors"
        aria-expanded={isOpen}
      >
        <Globe className="w-4 h-4 text-emerald-600" />
        <span>{language === 'en' ? 'English' : 'తెలుగు'}</span>
        <span className="text-xs text-emerald-500">▾</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-36 rounded-xl bg-white shadow-lg ring-1 ring-black/5 z-50 py-1 overflow-hidden border border-emerald-100">
          <button
            onClick={() => {
              setLanguage('en');
              setIsOpen(false);
            }}
            className={`w-full flex items-center justify-between px-4 py-2.5 text-sm text-left transition-colors ${
              language === 'en'
                ? 'bg-emerald-50 text-emerald-800 font-semibold'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <span>English</span>
            {language === 'en' && <Check className="w-4 h-4 text-emerald-600" />}
          </button>
          
          <button
            onClick={() => {
              setLanguage('te');
              setIsOpen(false);
            }}
            className={`w-full flex items-center justify-between px-4 py-2.5 text-sm text-left transition-colors ${
              language === 'te'
                ? 'bg-emerald-50 text-emerald-800 font-semibold'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <span>తెలుగు</span>
            {language === 'te' && <Check className="w-4 h-4 text-emerald-600" />}
          </button>
        </div>
      )}
    </div>
  );
};
