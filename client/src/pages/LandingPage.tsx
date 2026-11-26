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
  BookOpen,
  MapPin,
  Sparkles,
  Leaf,
  FlaskConical,
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (view: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigate,
}) => {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen bg-[#f6f5f2] text-[#1f2c27]">

      {/* HERO SECTION (Agrikon Atmospheric Forest Landscape + Golden Spark + Torn Edge) */}
      <section className="relative overflow-hidden bg-[#173a2d] text-white pt-20 pb-28 lg:pt-28 lg:pb-36 agri-torn-bottom">
        {/* Background Farm Photography */}
        <img
          src="/images/village_transplanting.jpg"
          alt="Lush agricultural fields"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />
        {/* Deep Forest-Green Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(23, 58, 45, 0.92) 0%, rgba(31, 78, 61, 0.78) 52%, rgba(37, 89, 70, 0.48) 100%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl space-y-6">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#f7c35f] text-xs font-bold uppercase tracking-widest backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#f7c35f]" />
              <span>
                {language === 'en'
                  ? 'Official Agricultural Guidance & Direct Market Network'
                  : 'అధికారిక వ్యవసాయ సాగు మార్గదర్శకాలు & మార్కెట్ కనెక్టివిటీ'}
              </span>
            </div>

            {/* Display Headline with Golden Spark Accent */}
            <div className="relative inline-block">
              <h1 className="font-agri-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.12] text-white pr-8">
                {t('heroTitle')}
              </h1>
              {/* Signature 3-ray golden spark from reference image */}
              <svg
                className="w-8 h-8 text-[#f7c35f] absolute -top-3 right-0 hidden sm:block"
                viewBox="0 0 36 36"
                fill="none"
              >
                <path d="M8 22L20 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <path d="M14 25L29 17" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <path d="M16 30L30 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>

            <p className="text-base sm:text-lg text-[#e3ece7] font-normal leading-relaxed max-w-xl">
              {t('heroSubtitle')}
            </p>

            {/* CTA Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => onNavigate('register')}
                className="px-7 py-3.5 bg-[#f7c35f] hover:bg-[#ebb142] text-[#1f2c27] font-extrabold rounded-lg shadow-lg transition-all flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer"
              >
                <span>{t('register')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('login')}
                className="px-7 py-3.5 bg-[#49a760] hover:bg-[#3c8e50] text-white font-bold rounded-lg shadow-md transition-colors flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer"
              >
                <span>{t('login')}</span>
              </button>

              <button
                onClick={() => onNavigate('login')}
                className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg border border-white/25 backdrop-blur-xs transition-colors flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <span>{t('explorePlatform')}</span>
              </button>
            </div>

            {/* Quick Live Stats Strip */}
            <div className="pt-6 grid grid-cols-3 gap-4 max-w-lg border-t border-white/20">
              <div>
                <div className="text-2xl font-extrabold text-[#f7c35f]">50+</div>
                <div className="text-xs text-[#d5dfd9]">{t('allCrops')}</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[#f7c35f]">100%</div>
                <div className="text-xs text-[#d5dfd9]">
                  {language === 'en' ? 'Verified Buyer Prices' : 'ధృవీకరించిన ధరలు'}
                </div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[#f7c35f]">12-Step</div>
                <div className="text-xs text-[#d5dfd9]">{t('viewFarmingGuide')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WARM GOLDEN STRIP WITH 3 FEATURE PHOTO CARDS (Signature Reference Band) */}
      <section className="bg-[#f7c35f] pt-8 pb-16 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Showcase Card 1 */}
            <div
              onClick={() => onNavigate('login')}
              className="bg-white rounded-md overflow-hidden shadow-lg hover:-translate-y-1 transition-all cursor-pointer group"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src="/images/chilli_ripe_harvest.jpg"
                  alt="Crop Advice & Farming Guidance"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="py-4 px-5 text-center bg-white">
                <h3 className="text-sm font-extrabold text-[#255946]">
                  {language === 'en' ? 'Crop Advice & Farming Guidance' : 'పంట సలహాలు & సాగు మార్గదర్శనం'}
                </h3>
              </div>
            </div>

            {/* Showcase Card 2 */}
            <div
              onClick={() => onNavigate('login')}
              className="bg-white rounded-md overflow-hidden shadow-lg hover:-translate-y-1 transition-all cursor-pointer group"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src="/images/village_seeds_sprout.jpg"
                  alt="Buy & Sell Crops"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="py-4 px-5 text-center bg-white">
                <h3 className="text-sm font-extrabold text-[#255946]">
                  {language === 'en' ? 'Buy & Sell Crops' : 'పంటల కొనుగోలు & అమ్మకాలు'}
                </h3>
              </div>
            </div>

            {/* Showcase Card 3 */}
            <div
              onClick={() => onNavigate('login')}
              className="bg-white rounded-md overflow-hidden shadow-lg hover:-translate-y-1 transition-all cursor-pointer group"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src="/images/village_irrigation.jpg"
                  alt="Fertilizer & Pesticide Hub"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="py-4 px-5 text-center bg-white">
                <h3 className="text-sm font-extrabold text-[#255946]">
                  {language === 'en' ? 'Fertilizer & Pesticide Hub' : 'ఎరువులు & మందుల వేదిక'}
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN BENEFITS / ABOUT COLLAGE SECTION (White Background + Overlapping Photos + Golden Trust Circle) */}
      <section className="py-20 sm:py-24 bg-white relative overflow-hidden">
        {/* Faint Farm Sketch Watermark on Bottom Right */}
        <svg
          className="hidden lg:block absolute right-4 bottom-4 w-72 h-44 text-[#255946]/[0.05] pointer-events-none"
          viewBox="0 0 320 180"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M20 160 H300 M60 160 V95 L110 60 L160 95 V160 M160 160 V75 L210 45 L250 75 V160" />
          <circle cx="95" cy="130" r="14" />
          <path d="M265 160 V115 H290 V160" />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Overlapping Photo Collage */}
            <div className="lg:col-span-5 relative px-4 sm:px-0">
              {/* Circular Golden Trusted Badge */}
              <div className="w-24 h-24 rounded-full bg-[#f7c35f] text-[#1f2c27] shadow-xl flex flex-col items-center justify-center text-center absolute -top-5 left-0 sm:-left-4 z-20 ring-4 ring-white">
                <span className="text-[10px] font-bold uppercase tracking-wider leading-none">
                  {language === 'en' ? 'Trusted' : 'నమ్మకం'}
                </span>
                <span className="text-xl font-black text-[#255946] leading-tight mt-0.5">
                  50+
                </span>
                <span className="text-[9px] font-bold uppercase leading-none">
                  {t('allCrops')}
                </span>
              </div>

              {/* Primary Tall Photo */}
              <div className="rounded-xl overflow-hidden shadow-xl border border-[#e4dfd3] ml-6 sm:ml-8">
                <img
                  src="/images/village_harvest_dry.jpg"
                  alt="Golden harvest field"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </div>

              {/* Overlapping Secondary Photo */}
              <div className="w-48 sm:w-56 rounded-xl overflow-hidden shadow-2xl border-4 border-white -mt-24 relative z-10">
                <img
                  src="/images/village_crop_weeding.jpg"
                  alt="Field care and cultivation"
                  className="w-full h-36 sm:h-40 object-cover"
                />
              </div>
            </div>

            {/* Right Editorial Content & 4 Core Benefits */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#49a760]">
                  <Leaf className="w-4 h-4" />
                  <span>{t('tagline')}</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#255946] tracking-tight leading-tight">
                  {t('whyChooseUs')}
                </h2>

                <p className="font-agri-display text-lg sm:text-xl text-[#c58818] leading-snug">
                  {language === 'en'
                    ? 'Designed specifically to help farmers make informed decisions before sowing, prevent crop diseases, and secure top prices.'
                    : 'రైతులు విత్తనం విత్తే ముందు లాభదాయకమైన రకాలను ఎంచుకోవడానికి, తెగుళ్లను నివారించి అధిక ధరను పొందడానికి సహాయం చేస్తుంది.'}
                </p>
              </div>

              {/* 4 Benefits Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                {/* Benefit 1 */}
                <div className="p-4 rounded-xl bg-[#f6f5f2] border border-[#e4dfd3] hover:border-[#49a760] transition-all flex items-start gap-3.5 group">
                  <div className="w-11 h-11 rounded-lg bg-[#49a760] text-white flex items-center justify-center shrink-0 group-hover:bg-[#255946] transition-colors">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#255946] mb-1">
                      {t('benefit1Title')}
                    </h3>
                    <p className="text-xs text-[#68746f] leading-relaxed">
                      {t('benefit1Desc')}
                    </p>
                  </div>
                </div>

                {/* Benefit 2 */}
                <div className="p-4 rounded-xl bg-[#f6f5f2] border border-[#e4dfd3] hover:border-[#f7c35f] transition-all flex items-start gap-3.5 group">
                  <div className="w-11 h-11 rounded-lg bg-[#f7c35f] text-[#1f2c27] flex items-center justify-center shrink-0">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#255946] mb-1">
                      {t('benefit2Title')}
                    </h3>
                    <p className="text-xs text-[#68746f] leading-relaxed">
                      {t('benefit2Desc')}
                    </p>
                  </div>
                </div>

                {/* Benefit 3 */}
                <div className="p-4 rounded-xl bg-[#f6f5f2] border border-[#e4dfd3] hover:border-[#49a760] transition-all flex items-start gap-3.5 group">
                  <div className="w-11 h-11 rounded-lg bg-[#255946] text-white flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#255946] mb-1">
                      {t('benefit3Title')}
                    </h3>
                    <p className="text-xs text-[#68746f] leading-relaxed">
                      {t('benefit3Desc')}
                    </p>
                  </div>
                </div>

                {/* Benefit 4 */}
                <div className="p-4 rounded-xl bg-[#f6f5f2] border border-[#e4dfd3] hover:border-[#49a760] transition-all flex items-start gap-3.5 group">
                  <div className="w-11 h-11 rounded-lg bg-[#49a760] text-white flex items-center justify-center shrink-0 group-hover:bg-[#255946] transition-colors">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#255946] mb-1">
                      {t('benefit4Title')}
                    </h3>
                    <p className="text-xs text-[#68746f] leading-relaxed">
                      {t('benefit4Desc')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Dual Action Buttons (Golden + Leaf Green matching Reference) */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  onClick={() => onNavigate('register')}
                  className="px-7 py-3.5 bg-[#f7c35f] hover:bg-[#ebb142] text-[#1f2c27] font-extrabold rounded-lg shadow-sm transition-colors text-sm cursor-pointer"
                >
                  {t('register')}
                </button>
                <button
                  onClick={() => onNavigate('login')}
                  className="px-7 py-3.5 bg-[#49a760] hover:bg-[#3c8e50] text-white font-bold rounded-lg shadow-sm transition-colors text-sm cursor-pointer"
                >
                  {t('login')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UNIFIED PLATFORM FEATURES ("What We're Offering" Warm Cream Band with Circular Green Icon Badges) */}
      <section className="py-20 sm:py-24 bg-[#f6f5f2] agri-torn-cream-top border-b border-[#e4dfd3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="w-9 h-9 rounded-full bg-[#49a760]/15 text-[#49a760] flex items-center justify-center mx-auto">
              <Sprout className="w-5 h-5" />
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#68746f]">
              {language === 'en' ? 'WHAT WE ARE OFFERING' : 'మా ప్రధాన సేవలు'}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#255946] tracking-tight">
              {language === 'en' ? 'Complete Agricultural Power In One Place' : 'అన్ని వ్యవసాయ పరిష్కారాలు ఒకే చోట'}
            </h2>
            <p className="text-[#68746f] text-sm sm:text-base">
              {language === 'en'
                ? 'Every registered user can access crop guidance, buy or sell farm produce, and trade fertilizers seamlessly.'
                : 'రిజిస్టర్ చేసుకున్న ప్రతి వినియోగదారుడు పంటల సాగు సలహాలు, పంటల కొనుగోలు-అమ్మకాలు మరియు ఎరువుల మార్కెట్ ఫీచర్లను సులభంగా ఉపయోగించుకోవచ్చు.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1: Crop Suggestions & Farming Guidance */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-[#e4dfd3] flex flex-col justify-between hover:shadow-xl transition-all group">
              <div>
                <div className="h-48 overflow-hidden relative">
                  <img
                    src="/images/chilli_plant_growth.jpg"
                    alt="Crop Advice & Farming Guidance"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                {/* Circular Overlapping Leaf-Green Icon Badge */}
                <div className="w-16 h-16 rounded-full bg-[#49a760] text-white border-4 border-white shadow-md -mt-8 mx-auto relative z-10 flex items-center justify-center">
                  <Sprout className="w-7 h-7" />
                </div>

                <div className="px-7 pt-4 pb-6 text-center">
                  <h3 className="text-xl font-extrabold text-[#255946] mb-3">
                    {language === 'en' ? 'Crop Advice & Farming Guidance' : 'పంట సలహాలు & సాగు మార్గదర్శనం'}
                  </h3>
                  <p className="text-sm text-[#68746f] leading-relaxed mb-6">
                    {language === 'en'
                      ? 'Get scientific 12-step cultivation guides, disease diagnostic remedies, and high-yielding variety comparisons.'
                      : 'శాస్త్రీయమైన 12 దశల సాగు విధానాలు, చీడపీడల నివారణ మందులు మరియు ఉత్తమ రకాల పోలికలు పొందండి.'}
                  </p>

                  <ul className="space-y-2.5 text-xs text-[#1f2c27] font-semibold text-left bg-[#f6f5f2] p-4 rounded-xl border border-[#e4dfd3]">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#49a760] shrink-0" />
                      <span>{t('recommendedCrops')}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#49a760] shrink-0" />
                      <span>{t('varietiesInDemand')}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#49a760] shrink-0" />
                      <span>{t('farmingGuideTitle')}</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="px-7 pb-7">
                <button
                  onClick={() => onNavigate('login')}
                  className="w-full py-3 bg-[#255946] hover:bg-[#1f4e3d] text-white font-bold rounded-lg text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{language === 'en' ? 'Explore Crop Guidance' : 'సాగు సలహాలు చూడండి'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Feature 2: Buy & Sell Crops */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-[#e4dfd3] flex flex-col justify-between hover:shadow-xl transition-all group">
              <div>
                <div className="h-48 overflow-hidden relative">
                  <img
                    src="/images/chilli_dry_guntur.jpg"
                    alt="Buy & Sell Crops"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="w-16 h-16 rounded-full bg-[#f7c35f] text-[#1f2c27] border-4 border-white shadow-md -mt-8 mx-auto relative z-10 flex items-center justify-center">
                  <ShoppingBag className="w-7 h-7" />
                </div>

                <div className="px-7 pt-4 pb-6 text-center">
                  <h3 className="text-xl font-extrabold text-[#255946] mb-3">
                    {language === 'en' ? 'Buy & Sell Crops' : 'పంటల కొనుగోలు & అమ్మకాలు'}
                  </h3>
                  <p className="text-sm text-[#68746f] leading-relaxed mb-6">
                    {language === 'en'
                      ? 'Connect directly with wholesale buyers and farmers with transparent price per quintal and quantity requirements.'
                      : 'పారదర్శక క్వింటాల్ ధరలతో నేరుగా కొనుగోలుదారులు మరియు రైతులతో వ్యాపారం చేయండి.'}
                  </p>

                  <ul className="space-y-2.5 text-xs text-[#1f2c27] font-semibold text-left bg-[#f6f5f2] p-4 rounded-xl border border-[#e4dfd3]">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#d89b2b] shrink-0" />
                      <span>{t('postNewRequirement')}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#d89b2b] shrink-0" />
                      <span>Live Offered Price / Quintal</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#d89b2b] shrink-0" />
                      <span>Direct Buyer & Farmer Contact</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="px-7 pb-7">
                <button
                  onClick={() => onNavigate('login')}
                  className="w-full py-3 bg-[#f7c35f] hover:bg-[#ebb142] text-[#1f2c27] font-extrabold rounded-lg text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{language === 'en' ? 'Browse Crop Market' : 'పంటల మార్కెట్ చూడండి'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Feature 3: Fertilizer Marketplace */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-[#e4dfd3] flex flex-col justify-between hover:shadow-xl transition-all group">
              <div>
                <div className="h-48 overflow-hidden relative">
                  <img
                    src="/images/village_knapsack_spray.jpg"
                    alt="Fertilizer & Pesticide Hub"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="w-16 h-16 rounded-full bg-[#49a760] text-white border-4 border-white shadow-md -mt-8 mx-auto relative z-10 flex items-center justify-center">
                  <FlaskConical className="w-7 h-7" />
                </div>

                <div className="px-7 pt-4 pb-6 text-center">
                  <h3 className="text-xl font-extrabold text-[#255946] mb-3">
                    {language === 'en' ? 'Fertilizer & Pesticide Hub' : 'ఎరువులు & మందుల వేదిక'}
                  </h3>
                  <p className="text-sm text-[#68746f] leading-relaxed mb-6">
                    {language === 'en'
                      ? 'Find or sell certified agricultural inputs, organic boosters, and specific remedies for crop diseases.'
                      : 'పంట చీడపీడలకు సరిపడే నాణ్యమైన ఎరువులు, మందులను కొనండి లేదా అమ్మండి.'}
                  </p>

                  <ul className="space-y-2.5 text-xs text-[#1f2c27] font-semibold text-left bg-[#f6f5f2] p-4 rounded-xl border border-[#e4dfd3]">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#49a760] shrink-0" />
                      <span>{t('availableProductsTitle')}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#49a760] shrink-0" />
                      <span>Disease-Specific Chemical Guidance</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#49a760] shrink-0" />
                      <span>Local Stock & Contact Sellers</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="px-7 pb-7">
                <button
                  onClick={() => onNavigate('login')}
                  className="w-full py-3 bg-[#49a760] hover:bg-[#3c8e50] text-white font-bold rounded-lg text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{language === 'en' ? 'Open Fertilizer Market' : 'ఎరువుల వేదిక చూడండి'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-20 sm:py-24 bg-white agri-torn-white-top">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="w-9 h-9 rounded-full bg-[#fdf5e2] text-[#b77e16] flex items-center justify-center mx-auto">
              <Store className="w-5 h-5" />
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#68746f]">
              {language === 'en' ? 'SIMPLE 3-STEP WORKFLOW' : '3 సులభమైన దశలు'}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#255946] tracking-tight">
              {t('howItWorksTitle')}
            </h2>
            <p className="text-[#68746f] text-sm sm:text-base">
              {language === 'en'
                ? 'Simple 3-step workflow connecting agricultural stakeholders.'
                : 'మూడు సులభమైన దశలలో మార్కెట్ అనుసంధానం పొంది ప్రయోజనం పొందండి.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="p-8 rounded-2xl bg-[#f6f5f2] border border-[#e4dfd3] text-center hover:border-[#49a760] transition-all">
              <div className="w-13 h-13 bg-[#f7c35f] text-[#1f2c27] rounded-full flex items-center justify-center font-black text-lg mx-auto mb-5 shadow-md ring-4 ring-white">
                1
              </div>
              <h3 className="text-lg font-extrabold text-[#255946] mb-2">
                {t('step1Title')}
              </h3>
              <p className="text-sm text-[#68746f] leading-relaxed">
                {t('step1Desc')}
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#f6f5f2] border border-[#e4dfd3] text-center hover:border-[#49a760] transition-all">
              <div className="w-13 h-13 bg-[#49a760] text-white rounded-full flex items-center justify-center font-black text-lg mx-auto mb-5 shadow-md ring-4 ring-white">
                2
              </div>
              <h3 className="text-lg font-extrabold text-[#255946] mb-2">
                {t('step2Title')}
              </h3>
              <p className="text-sm text-[#68746f] leading-relaxed">
                {t('step2Desc')}
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#f6f5f2] border border-[#e4dfd3] text-center hover:border-[#49a760] transition-all">
              <div className="w-13 h-13 bg-[#255946] text-white rounded-full flex items-center justify-center font-black text-lg mx-auto mb-5 shadow-md ring-4 ring-white">
                3
              </div>
              <h3 className="text-lg font-extrabold text-[#255946] mb-2">
                {t('step3Title')}
              </h3>
              <p className="text-sm text-[#68746f] leading-relaxed">
                {t('step3Desc')}
              </p>
            </div>
          </div>

          {/* Join Platform Banner */}
          <div className="mt-16 p-8 sm:p-10 rounded-2xl bg-[#255946] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border-b-4 border-[#f7c35f]">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="font-agri-display text-2xl sm:text-3xl font-bold text-[#f7c35f]">
                {language === 'en'
                  ? 'Join the Agricultural Network'
                  : 'వ్యవసాయ సహాయ వేదికలో చేరండి'}
              </h3>
              <p className="text-sm text-[#d5dfd9] max-w-xl">
                {language === 'en'
                  ? 'Create an account to start managing crop guidance, buyer requirements, or fertilizer sales.'
                  : 'ఖాతా నమోదు చేసుకుని సాగు మార్గదర్శకాలు, కొనుగోలుదారుల ఆఫర్లు మరియు ఎరువుల విక్రయాలను పొందండి.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('register')}
                className="px-7 py-3 bg-[#f7c35f] text-[#1f2c27] font-extrabold rounded-lg hover:bg-[#ebb142] transition-colors shadow-md text-sm cursor-pointer"
              >
                {t('register')}
              </button>
              <button
                onClick={() => onNavigate('login')}
                className="px-7 py-3 bg-[#49a760] text-white font-bold rounded-lg hover:bg-[#3c8e50] transition-colors shadow-md text-sm cursor-pointer"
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
