import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { User } from '../types';
import { Sprout, Phone, MapPin, Shield, Heart } from 'lucide-react';

interface FooterProps {
  currentUser?: User | null;
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentUser, onNavigate }) => {
  const { t, language } = useLanguage();

  const handleAction = (targetView: string) => {
    if (!currentUser) {
      onNavigate('login');
      return;
    }
    onNavigate(targetView);
  };

  return (
    <footer className="bg-[#1f4e3d] text-[#d5dfd9] border-t border-[#2d6651] relative overflow-hidden">
      {/* Subtle golden top accent line */}
      <div className="h-1.5 w-full bg-[#f7c35f]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#f7c35f] flex items-center justify-center text-[#1f2c27] font-bold shadow-sm">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                {t('platformName')}
              </span>
            </div>
            <p className="text-sm text-[#b9c9c0] leading-relaxed">
              {language === 'en'
                ? 'Empowering Indian agriculture by bridging Farmers, Crop Buyers, and Fertilizer Sellers through area-based recommendations and price transparency.'
                : 'ప్రాంత ఆధారిత సిఫార్సులు మరియు పారదర్శక ధరల ద్వారా రైతులు, కొనుగోలుదారులు మరియు ఎరువుల విక్రేతలను అనుసంధానించే సమగ్ర సాంకేతిక వేదిక.'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm tracking-wider uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#f7c35f]" />
              {language === 'en' ? 'Agricultural Services' : 'వ్యవసాయ సేవలు'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => handleAction('farmer-guide')}
                  className="hover:text-[#f7c35f] transition-colors cursor-pointer"
                >
                  {t('viewFarmingGuide')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleAction('disease-help')}
                  className="hover:text-[#f7c35f] transition-colors cursor-pointer"
                >
                  {t('checkDiseaseFertilizers')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleAction('dashboard')}
                  className="hover:text-[#f7c35f] transition-colors cursor-pointer"
                >
                  {t('varietiesInDemand')}
                </button>
              </li>
            </ul>
          </div>

          {/* Platform Features */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm tracking-wider uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#49a760]" />
              {language === 'en' ? 'Platform Features' : 'విభాగాలు'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => handleAction('dashboard')}
                  className="hover:text-[#f7c35f] transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>🌱</span> {language === 'en' ? 'Crop Guidance & Demands' : 'పంట సిఫార్సులు'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleAction('dashboard')}
                  className="hover:text-[#f7c35f] transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>🛒</span> {language === 'en' ? 'Buy & Sell Crops' : 'పంటల కొనుగోలు - అమ్మకాలు'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleAction('dashboard')}
                  className="hover:text-[#f7c35f] transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>🧪</span> {language === 'en' ? 'Fertilizer Marketplace' : 'ఎరువుల మార్కెట్'}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm tracking-wider uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#f7c35f]" />
              {language === 'en' ? 'Helpline & Support' : 'సహాయ కేంద్రం'}
            </h4>
            <div className="space-y-3 text-sm text-[#c7d6ce]">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#f7c35f]" />
                <span>Kisan Helpline: 1800-180-1551</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#f7c35f]" />
                <span>Guntur Agri-Hub, Andhra Pradesh</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Shield className="w-4 h-4 text-[#49a760]" />
                <span>Verified Direct Marketplace</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#173a2d] border-t border-[#2d6651]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between text-xs text-[#a5bab0] gap-4">
          <p>© 2026 {t('platformName')}. All rights reserved.</p>
          <div className="flex items-center gap-1 text-[#c7d6ce]">
            <span>Built with care for Indian Agriculture</span>
            <Heart className="w-3.5 h-3.5 text-[#f7c35f] fill-[#f7c35f] inline" />
          </div>
        </div>
      </div>
    </footer>
  );
};
