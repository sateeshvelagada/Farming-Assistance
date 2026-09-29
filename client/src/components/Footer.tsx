import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { User } from '../types';
import { Sprout, Phone, MapPin, Mail, Shield, Heart } from 'lucide-react';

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
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-slate-950 font-bold">
                <Sprout className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                {t('platformName')}
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {language === 'en'
                ? 'Empowering Indian agriculture by bridging Farmers, Crop Buyers, and Fertilizer Sellers through area-based recommendations and price transparency.'
                : 'ప్రాంత ఆధారిత సిఫార్సులు మరియు పారదర్శక ధరల ద్వారా రైతులు, కొనుగోలుదారులు మరియు ఎరువుల విక్రేతలను అనుసంధానించే సమగ్ర సాంకేతిక వేదిక.'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
              {language === 'en' ? 'Agricultural Services' : 'వ్యవసాయ సేవలు'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => handleAction('farmer-guide')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  {t('viewFarmingGuide')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleAction('disease-help')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  {t('checkDiseaseFertilizers')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleAction('dashboard')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  {t('varietiesInDemand')}
                </button>
              </li>
            </ul>
          </div>

          {/* Platform Features */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
              {language === 'en' ? 'Platform Features' : 'విభాగాలు'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => handleAction('dashboard')}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>🌱</span> {language === 'en' ? 'Crop Guidance & Demands' : 'పంట సిఫార్సులు'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleAction('dashboard')}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>🛒</span> {language === 'en' ? 'Buy & Sell Crops' : 'పంటల కొనుగోలు - అమ్మకాలు'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleAction('dashboard')}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>🧪</span> {language === 'en' ? 'Fertilizer Marketplace' : 'ఎరువుల మార్కెట్'}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
              {language === 'en' ? 'Helpline & Support' : 'సహాయ కేంద్రం'}
            </h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Kisan Helpline: 1800-180-1551</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>Guntur Agri-Hub, Andhra Pradesh</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>Verified Direct Marketplace</span>
              </div>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 {t('platformName')}. All rights reserved.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Built with care for Indian Agriculture</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          </div>
        </div>
      </div>
    </footer>
  );
};
