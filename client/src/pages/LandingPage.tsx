import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  Sprout,
  ShoppingBag,
  Store,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Search,
  BookOpen,
  MapPin,
  Sparkles,
  PhoneCall,
  Users
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (view: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigate,
}) => {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-900 via-emerald-800 to-emerald-900 text-white py-20 lg:py-28">
        {/* Background Overlay Accent */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs sm:text-sm font-medium backdrop-blur-xs">
              <Sparkles className="w-4 h-4 text-emerald-300" />
              <span>
                {language === 'en'
                  ? 'Official Agricultural Guidance & Direct Market Network'
                  : 'అధికారిక వ్యవసాయ సాగు మార్గదర్శకాలు & మార్కెట్ కనెక్టివిటీ'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
              {t('heroTitle')}
            </h1>

            <p className="text-base sm:text-xl text-emerald-100 font-normal leading-relaxed max-w-2xl mx-auto">
              {t('heroSubtitle')}
            </p>

            {/* CTA Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => onNavigate('register')}
                className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/40 transition-all flex items-center justify-center gap-2 text-base"
              >
                <span>{t('register')}</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => onNavigate('login')}
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 backdrop-blur-xs transition-colors flex items-center justify-center gap-2 text-base"
              >
                <span>{t('login')}</span>
              </button>

              <button
                onClick={() => onNavigate('login')}
                className="w-full sm:w-auto px-6 py-4 bg-emerald-950/80 hover:bg-emerald-950 text-emerald-200 font-semibold rounded-xl border border-emerald-700/50 transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <span>{t('explorePlatform')}</span>
              </button>
            </div>

            {/* Quick Live Stats Pill */}
            <div className="pt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-xl mx-auto border-t border-emerald-700/50 text-center">
              <div>
                <div className="text-2xl font-bold text-white">50+</div>
                <div className="text-xs text-emerald-200">{t('allCrops')}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">100%</div>
                <div className="text-xs text-emerald-200">
                  {language === 'en' ? 'Verified Buyer Prices' : 'ధృవీకరించిన ధరలు'}
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-2xl font-bold text-white">12-Step</div>
                <div className="text-xs text-emerald-200">{t('viewFarmingGuide')}</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MAIN BENEFITS SECTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900">
              {t('whyChooseUs')}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              {language === 'en'
                ? 'Designed specifically to help farmers make informed decisions before sowing, prevent crop diseases, and secure top prices.'
                : 'రైతులు విత్తనం విత్తే ముందు లాభదాయకమైన రకాలను ఎంచుకోవడానికి, తెగుళ్లను నివారించి అధిక ధరను పొందడానికి సహాయం చేస్తుంది.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Benefit 1 */}
            <div className="p-6 rounded-2xl bg-emerald-50/50 border border-emerald-100 hover:border-emerald-300 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {t('benefit1Title')}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t('benefit1Desc')}
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="p-6 rounded-2xl bg-amber-50/50 border border-amber-100 hover:border-amber-300 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-amber-600 text-white flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {t('benefit2Title')}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t('benefit2Desc')}
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="p-6 rounded-2xl bg-blue-50/50 border border-blue-100 hover:border-blue-300 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {t('benefit3Title')}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t('benefit3Desc')}
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="p-6 rounded-2xl bg-purple-50/50 border border-purple-100 hover:border-purple-300 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {t('benefit4Title')}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t('benefit4Desc')}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* UNIFIED PLATFORM FEATURES */}
      <section className="py-16 sm:py-24 bg-slate-100/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900">
              {language === 'en' ? 'Complete Agricultural Power In One Place' : 'అన్ని వ్యవసాయ పరిష్కారాలు ఒకే చోట'}
            </h2>
            <p className="text-slate-600 text-base">
              {language === 'en'
                ? 'Every registered user can access crop guidance, buy or sell farm produce, and trade fertilizers seamlessly.'
                : 'రిజిస్టర్ చేసుకున్న ప్రతి వినియోగదారుడు పంటల సాగు సలహాలు, పంటల కొనుగోలు-అమ్మకాలు మరియు ఎరువుల మార్కెట్ ఫీచర్లను సులభంగా ఉపయోగించుకోవచ్చు.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Feature 1: Crop Suggestions & Farming Guidance */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 flex flex-col justify-between hover:shadow-xl transition-all">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl mb-6">
                  🌱
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {language === 'en' ? 'Crop Advice & Farming Guidance' : 'పంట సలహాలు & సాగు మార్గదర్శనం'}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {language === 'en'
                    ? 'Get scientific 12-step cultivation guides, disease diagnostic remedies, and high-yielding variety comparisons.'
                    : 'శాస్త్రీయమైన 12 దశల సాగు విధానాలు, చీడపీడల నివారణ మందులు మరియు ఉత్తమ రకాల పోలికలు పొందండి.'}
                </p>

                <ul className="space-y-2.5 text-xs text-slate-700 font-medium mb-8">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{t('recommendedCrops')}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{t('varietiesInDemand')}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{t('farmingGuideTitle')}</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => onNavigate('login')}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{language === 'en' ? 'Explore Crop Guidance' : 'సాగు సలహాలు చూడండి'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Feature 2: Buy & Sell Crops */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 flex flex-col justify-between hover:shadow-xl transition-all">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center text-2xl mb-6">
                  🛒
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {language === 'en' ? 'Buy & Sell Crops' : 'పంటల కొనుగోలు & అమ్మకాలు'}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {language === 'en'
                    ? 'Connect directly with wholesale buyers and farmers with transparent price per quintal and quantity requirements.'
                    : 'పారదర్శక క్వింటాల్ ధరలతో నేరుగా కొనుగోలుదారులు మరియు రైతులతో వ్యాపారం చేయండి.'}
                </p>

                <ul className="space-y-2.5 text-xs text-slate-700 font-medium mb-8">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{t('postNewRequirement')}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Live Offered Price / Quintal</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Direct Buyer & Farmer Contact</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => onNavigate('login')}
                className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{language === 'en' ? 'Browse Crop Market' : 'పంటల మార్కెట్ చూడండి'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Feature 3: Fertilizer Marketplace */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 flex flex-col justify-between hover:shadow-xl transition-all">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center text-2xl mb-6">
                  🧪
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {language === 'en' ? 'Fertilizer & Pesticide Hub' : 'ఎరువులు & మందుల వేదిక'}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {language === 'en'
                    ? 'Find or sell certified agricultural inputs, organic boosters, and specific remedies for crop diseases.'
                    : 'పంట చీడపీడలకు సరిపడే నాణ్యమైన ఎరువులు, మందులను కొనండి లేదా అమ్మండి.'}
                </p>

                <ul className="space-y-2.5 text-xs text-slate-700 font-medium mb-8">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{t('availableProductsTitle')}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Disease-Specific Chemical Guidance</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Local Stock & Contact Sellers</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => onNavigate('login')}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{language === 'en' ? 'Open Fertilizer Market' : 'ఎరువుల వేదిక చూడండి'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900">
              {t('howItWorksTitle')}
            </h2>
            <p className="text-slate-600 text-base">
              {language === 'en'
                ? 'Simple 3-step workflow connecting agricultural stakeholders.'
                : 'మూడు సులభమైన దశలలో మార్కెట్ అనుసంధానం పొంది ప్రయోజనం పొందండి.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            
            <div className="p-8 rounded-2xl bg-emerald-50/60 border border-emerald-100 text-center relative">
              <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4 shadow-md">
                1
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {t('step1Title')}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t('step1Desc')}
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-emerald-50/60 border border-emerald-100 text-center relative">
              <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4 shadow-md">
                2
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {t('step2Title')}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t('step2Desc')}
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-emerald-50/60 border border-emerald-100 text-center relative">
              <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4 shadow-md">
                3
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {t('step3Title')}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t('step3Desc')}
              </p>
            </div>

          </div>

          {/* Join Platform Banner */}
          <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-emerald-800 to-teal-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-xl sm:text-2xl font-bold">
                {language === 'en'
                  ? 'Join the Agricultural Network'
                  : 'వ్యవసాయ సహాయ వేదికలో చేరండి'}
              </h3>
              <p className="text-sm text-emerald-100 max-w-xl">
                {language === 'en'
                  ? 'Create an account to start managing crop guidance, buyer requirements, or fertilizer sales.'
                  : 'ఖాతా నమోదు చేసుకుని సాగు మార్గదర్శకాలు, కొనుగోలుదారుల ఆఫర్లు మరియు ఎరువుల విక్రయాలను పొందండి.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('register')}
                className="px-6 py-3 bg-white text-emerald-900 font-bold rounded-xl hover:bg-emerald-50 transition-colors shadow-md text-sm"
              >
                {t('register')}
              </button>
              <button
                onClick={() => onNavigate('login')}
                className="px-6 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-500 border border-emerald-400/40 transition-colors text-sm"
              >
                {t('login')}
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
