import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Crop, CropVarietyDemand, BuyerRequirement } from '../types';
import { mockCrops } from '../data/mockCrops';
import { mockRequirements } from '../data/mockBuyers';
import { ProfitabilityModal } from '../components/ProfitabilityModal';
import {
  MapPin,
  TrendingUp,
  Search,
  BookOpen,
  ShieldCheck,
  PhoneCall,
  MessageSquare,
  Sparkles,
  ChevronRight,
  Filter,
  BarChart3,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface FarmerDashboardProps {
  farmerDistrict: string;
  onSelectFarmingGuide: (cropId: string, varietyId: string) => void;
  onSelectDiseaseAssistance: (cropId: string) => void;
  buyerRequirements: BuyerRequirement[];
}

const ALL_DISTRICTS = [
  'Guntur', 'Krishna', 'East Godavari', 'West Godavari', 'Kurnool',
  'Anantapur', 'Prakasam', 'Chittoor', 'Kadapa', 'Visakhapatnam',
  'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam', 'Nalgonda', 'Adilabad'
];

export const FarmerDashboard: React.FC<FarmerDashboardProps> = ({
  farmerDistrict,
  onSelectFarmingGuide,
  onSelectDiseaseAssistance,
  buyerRequirements,
}) => {
  const { t, language } = useLanguage();
  const [selectedDistrict, setSelectedDistrict] = useState(farmerDistrict || 'Guntur');
  const [selectedCropId, setSelectedCropId] = useState<string>('rice');
  const [searchQuery, setSearchQuery] = useState('');
  const [comparingVarieties, setComparingVarieties] = useState<CropVarietyDemand[] | null>(null);

  // Filter crops suitable for selected district
  const recommendedCrops = mockCrops.filter(
    (c) =>
      c.suitableDistricts.includes(selectedDistrict) ||
      searchQuery !== ''
  ).filter((c) =>
    language === 'en'
      ? c.nameEn.toLowerCase().includes(searchQuery.toLowerCase())
      : c.nameTe.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedCrop = mockCrops.find((c) => c.id === selectedCropId) || mockCrops[0];

  // Active buyer requirements for selected crop
  const activeCropBuyers = buyerRequirements.filter(
    (r) => r.cropId === selectedCrop.id && r.status === 'active'
  );

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* DASHBOARD HEADER & DISTRICT SELECTOR */}
        <div className="bg-gradient-to-r from-emerald-800 to-teal-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-700/50 text-emerald-200 text-xs font-semibold">
              <span>🌱 {t('roleFarmer')} {t('dashboard')}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {t('recommendedCrops')}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-xl">
              {language === 'en'
                ? 'Showing crops & varieties with active market buyer demand in your farming district.'
                : 'మీ జిల్లాలో కొనుగోలుదారుల డిమాండ్ మరియు ఎక్కువ ధర పలుకుతున్న పంటల వివరాలు.'}
            </p>
          </div>

          {/* District Change Box */}
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 min-w-[260px] space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-200">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>{t('yourArea')}</span>
            </div>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full bg-emerald-950 text-white font-bold text-sm px-3 py-2 rounded-lg border border-emerald-700 focus:outline-hidden cursor-pointer"
            >
              {ALL_DISTRICTS.map((dist) => (
                <option key={dist} value={dist}>
                  📍 {dist} District
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* CROP SUGGESTIONS & SELECTION GRID */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                {t('recommendedCrops')} ({selectedDistrict})
              </h2>
              <p className="text-xs text-slate-500">
                {t('cropSelection')}
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('search')}
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 outline-hidden"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {recommendedCrops.map((crop) => {
              const isSelected = crop.id === selectedCropId;
              return (
                <button
                  key={crop.id}
                  onClick={() => setSelectedCropId(crop.id)}
                  className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between group ${
                    isSelected
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-md ring-2 ring-emerald-600/30'
                      : 'bg-white text-slate-800 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl">{crop.icon}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isSelected ? 'bg-emerald-700 text-white' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {crop.varieties.length} Varieties
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-sm leading-tight mb-1">
                      {language === 'en' ? crop.nameEn : crop.nameTe}
                    </h3>
                    <p className={`text-[11px] ${isSelected ? 'text-emerald-100' : 'text-slate-500'}`}>
                      Suitable for {selectedDistrict}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* SELECTED CROP VARIETIES IN BUYER DEMAND */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                <span>🔥 Live Market Buyer Demand</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900">
                {language === 'en' ? selectedCrop.nameEn : selectedCrop.nameTe} — {t('varietiesInDemand')}
              </h3>
              <p className="text-xs text-slate-500">
                {t('noBuyerDemandWarning')}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setComparingVarieties(selectedCrop.varieties)}
                className="px-4 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors"
              >
                <BarChart3 className="w-4 h-4 text-emerald-600" />
                <span>{t('compareVarieties')}</span>
              </button>

              <button
                onClick={() => onSelectDiseaseAssistance(selectedCrop.id)}
                className="px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-rose-600" />
                <span>{t('checkDiseaseFertilizers')}</span>
              </button>
            </div>
          </div>

          {/* Varieties List Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {selectedCrop.varieties.map((variety) => (
              <div
                key={variety.id}
                className="bg-slate-50 rounded-xl p-5 border border-slate-200 hover:border-emerald-400 hover:shadow-md transition-all space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-slate-900 text-base leading-snug">
                      {variety.varietyName}
                    </h4>
                    <span className="text-xs text-slate-500">
                      Duration: {variety.durationDays} {t('days')} • Season: {variety.season}
                    </span>
                  </div>

                  {variety.demandLevel === 'high' ? (
                    <span className="px-2.5 py-1 bg-rose-100 text-rose-700 text-xs font-bold rounded-full border border-rose-200 shrink-0">
                      🔥 High Demand
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded-full border border-amber-200 shrink-0">
                      ⚡ Medium Demand
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-600 italic">
                  "{language === 'en' ? variety.descriptionEn : variety.descriptionTe}"
                </p>

                {/* Price & Demand Stats */}
                <div className="grid grid-cols-2 gap-3 bg-white p-3 rounded-xl border border-slate-200 text-xs">
                  <div>
                    <span className="text-slate-500 block">{t('offeredPrice')}</span>
                    <span className="font-bold text-emerald-700 text-base">
                      ₹{variety.averagePricePerQuintal}
                    </span>
                    <span className="text-[10px] text-slate-400 block">/ Quintal (100kg)</span>
                  </div>

                  <div>
                    <span className="text-slate-500 block">{t('activeBuyersCount')}</span>
                    <span className="font-bold text-slate-900 text-base">
                      {variety.activeBuyerCount} Buyers
                    </span>
                    <span className="text-[10px] text-emerald-600 block font-medium">Ready to procurement</span>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => onSelectFarmingGuide(selectedCrop.id, variety.id)}
                    className="flex-1 py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>{t('viewFarmingGuide')}</span>
                  </button>

                  <button
                    onClick={() => onSelectDiseaseAssistance(selectedCrop.id)}
                    className="py-2.5 px-3 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl text-xs font-semibold flex items-center justify-center transition-colors"
                    title={t('checkDiseaseFertilizers')}
                  >
                    <ShieldCheck className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* ACTIVE BUYER OFFERS SECTION */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                {language === 'en' ? 'Active Buyer Procurement Requirements' : 'ప్రస్తుత కొనుగోలుదారుల ఆఫర్లు'}
              </h3>
              <p className="text-xs text-slate-500">
                {language === 'en'
                  ? `Direct purchasing demands published by verified mills & traders for ${selectedCrop.nameEn}`
                  : 'కొనుగోలుదారులు నమోదు చేసిన ప్రత్యక్ష ఆర్డర్లు మరియు ఆఫర్ ధరలు'}
              </p>
            </div>
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full">
              {activeCropBuyers.length} Offers Available
            </span>
          </div>

          {activeCropBuyers.length === 0 ? (
            <div className="p-8 text-center text-slate-500 bg-slate-50 rounded-xl text-sm">
              {t('noDataFound')}
            </div>
          ) : (
            <div className="space-y-4">
              {activeCropBuyers.map((req) => (
                <div
                  key={req.id}
                  className="p-5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-base">
                        {req.buyerCompany}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                        📍 {req.procurementDistrict}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600">
                      <span className="font-semibold text-slate-800">{req.varietyName}</span> • Quantity Needed: <span className="font-bold text-slate-900">{req.requiredQuantityQuintals} Quintals</span>
                    </p>

                    <p className="text-xs text-slate-500 italic">
                      Specs: {language === 'en' ? req.qualitySpecsEn : req.qualitySpecsTe}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right">
                      <span className="text-xs text-slate-500 block">{t('offeredPrice')}</span>
                      <span className="text-xl font-extrabold text-emerald-700">
                        ₹{req.offeredPricePerQuintal}
                      </span>
                      <span className="text-[10px] text-slate-400 block">/ Quintal</span>
                    </div>

                    <a
                      href={`tel:${req.contactPhone}`}
                      className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition-colors"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>{t('callNow')}</span>
                    </a>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Profitability Comparison Modal */}
      {comparingVarieties && (
        <ProfitabilityModal
          varieties={comparingVarieties}
          cropName={language === 'en' ? selectedCrop.nameEn : selectedCrop.nameTe}
          onClose={() => setComparingVarieties(null)}
          onSelectGuide={(vId) => onSelectFarmingGuide(selectedCrop.id, vId)}
        />
      )}
    </div>
  );
};
