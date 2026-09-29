import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { FertilizerProduct, CropDisease } from '../types';
import { mockCrops } from '../data/mockCrops';
import { mockDiseases } from '../data/mockDiseases';
import {
  ShieldCheck,
  PhoneCall,
  Store,
  AlertCircle,
  CheckCircle2,
  PackageCheck,
  PackageX,
  Filter,
  ArrowLeft
} from 'lucide-react';

interface DiseaseAssistancePageProps {
  initialCropId?: string;
  products: FertilizerProduct[];
  onBack: () => void;
}

export const DiseaseAssistancePage: React.FC<DiseaseAssistancePageProps> = ({
  initialCropId = 'rice',
  products,
  onBack,
}) => {
  const { t, language } = useLanguage();
  const [selectedCropId, setSelectedCropId] = useState(initialCropId);
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<string>('');
  const [showOnlyAvailable, setShowOnlyAvailable] = useState<boolean>(true);

  const selectedCrop = mockCrops.find((c) => c.id === selectedCropId) || mockCrops[0];

  const diseasesForCrop = mockDiseases.filter((d) => d.cropId === selectedCropId);

  // Default to first disease if not selected
  const activeDisease =
    diseasesForCrop.find((d) => d.id === selectedDiseaseId) ||
    diseasesForCrop[0] ||
    mockDiseases[0];

  const handleCropChange = (cId: string) => {
    setSelectedCropId(cId);
    const related = mockDiseases.filter((d) => d.cropId === cId);
    if (related.length > 0) {
      setSelectedDiseaseId(related[0].id);
    }
  };

  // Filter products matched to this crop & disease
  const matchedProducts = products.filter((prod) => {
    const cropMatch = prod.targetCropIds.includes(selectedCropId);
    const diseaseMatch =
      prod.targetDiseaseIds.length === 0 ||
      prod.targetDiseaseIds.includes(activeDisease.id);
    const availabilityMatch = showOnlyAvailable ? prod.isAvailable : true;
    return cropMatch && diseaseMatch && availabilityMatch;
  });

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-slate-50 py-4 sm:py-8 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
        
        {/* HEADER & BACK BUTTON */}
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-900 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('backToDashboard')}</span>
          </button>
        </div>

        {/* CROP & DISEASE SELECTOR BAR */}
        <div className="bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-300 flex items-center justify-center border border-rose-400/30">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {t('diseaseAssistanceTitle')}
              </h1>
              <p className="text-xs sm:text-sm text-emerald-100">
                {language === 'en'
                  ? 'Identify crop diseases, view preventive control steps & find in-stock products from local sellers.'
                  : 'పంటల తెగుళ్ళను గుర్తించి, సమీప విక్రేతల వద్ద లభించే మందుల సమాచారాన్ని చూడండి.'}
              </p>
            </div>
          </div>

          {/* Crop Selector Tabs */}
          <div className="space-y-2 pt-2 border-t border-white/15">
            <label className="block text-xs font-bold text-emerald-200 uppercase tracking-wider">
              1. {t('selectCrop')}
            </label>
            <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-thin">
              {mockCrops.map((c) => {
                const isSelected = c.id === selectedCropId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleCropChange(c.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                      isSelected
                        ? 'bg-emerald-500 text-white shadow-sm ring-2 ring-white/50'
                        : 'bg-white/10 hover:bg-white/20 text-white border border-white/15'
                    }`}
                  >
                    <span className="text-base leading-none">{c.icon}</span>
                    <span>{language === 'en' ? c.nameEn : c.nameTe}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Related Diseases for Selected Crop - Visual Cards with Photos */}
          <div className="space-y-2 pt-2 border-t border-white/15">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-emerald-200 uppercase tracking-wider">
                2. {language === 'en'
                  ? `Diseases Documented for ${selectedCrop.nameEn}:`
                  : `${selectedCrop.nameTe} సంబంధిత తెగుళ్ళు:`}
              </label>
              <span className="text-[11px] font-semibold text-emerald-300">
                {diseasesForCrop.length} {language === 'en' ? 'diseases' : 'తెగుళ్ళు'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {diseasesForCrop.map((d) => {
                const isSelected = d.id === activeDisease.id;
                return (
                  <div
                    key={d.id}
                    onClick={() => setSelectedDiseaseId(d.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                      isSelected
                        ? 'bg-white text-slate-900 shadow-md ring-2 ring-emerald-400 border-white'
                        : 'bg-white/10 hover:bg-white/15 text-white border-white/20'
                    }`}
                  >
                    <img
                      src={d.image}
                      alt={d.diseaseNameEn}
                      className="w-14 h-14 rounded-lg object-cover border border-white/20 shrink-0"
                      onError={(e) => {
                        e.currentTarget.src =
                          'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&q=80&w=200';
                      }}
                    />
                    <div className="min-w-0 flex-1">
                      <span
                        className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-md inline-block mb-1 ${
                          d.severity === 'high'
                            ? isSelected
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-rose-900/60 text-rose-200 border border-rose-700/50'
                            : isSelected
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-amber-900/60 text-amber-200 border border-amber-700/50'
                        }`}
                      >
                        {d.severity} severity
                      </span>
                      <h4 className={`text-xs font-bold leading-snug truncate ${isSelected ? 'text-slate-900' : 'text-white'}`}>
                        {language === 'en' ? d.diseaseNameEn : d.diseaseNameTe}
                      </h4>
                      <span className={`text-[10px] font-medium block truncate ${isSelected ? 'text-emerald-700' : 'text-emerald-200'}`}>
                        {isSelected
                          ? language === 'en' ? '✓ Active' : '✓ ఎంపికైంది'
                          : language === 'en' ? 'Tap to view' : 'తాకండి'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* DISEASE DIAGNOSIS CARD */}
        {activeDisease && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-200 uppercase tracking-wider">
                  Disease Diagnosis
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-2">
                  {language === 'en' ? activeDisease.diseaseNameEn : activeDisease.diseaseNameTe}
                </h2>
              </div>

              <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                Severity: {activeDisease.severity.toUpperCase()}
              </span>
            </div>

            {/* Disease Image & High-Level Visual */}
            {activeDisease.image && (
              <div className="relative rounded-xl overflow-hidden max-h-72 w-full border border-slate-200 shadow-xs">
                <img
                  key={activeDisease.id}
                  src={activeDisease.image}
                  alt={activeDisease.diseaseNameEn}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&q=80&w=600';
                  }}
                  className="w-full h-72 object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/80 via-slate-900/40 to-transparent p-4 text-white">
                  <p className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                    {language === 'en' ? 'Field Visual Symptom Reference' : 'క్షేత్రస్థాయి వ్యాధి లక్షణాల ఫోటో'}
                  </p>
                  <p className="text-sm font-semibold">
                    {language === 'en' ? activeDisease.diseaseNameEn : activeDisease.diseaseNameTe}
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Symptoms */}
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600" />
                  <span>{t('symptoms')}</span>
                </h3>
                <ul className="space-y-2 text-xs text-slate-700 font-medium">
                  {(language === 'en' ? activeDisease.symptomsEn : activeDisease.symptomsTe).map((sym, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-rose-600 font-bold">•</span>
                      <span>{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Preventive Controls */}
              <div className="p-5 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-3">
                <h3 className="text-xs font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{t('preventiveControl')}</span>
                </h3>
                <ul className="space-y-2 text-xs text-slate-700 font-medium">
                  {(language === 'en' ? activeDisease.preventionEn : activeDisease.preventionTe).map((prev, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">•</span>
                      <span>{prev}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            <p className="text-xs text-slate-500 italic bg-amber-50 p-3 rounded-lg border border-amber-200">
              <span className="font-bold">{t('causes')}: </span>
              {language === 'en' ? activeDisease.causesEn : activeDisease.causesTe}
            </p>

          </div>
        )}

        {/* DISEASE → FERTILIZER / REMEDY PRODUCTS SECTION */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                {t('availableProductsTitle')}
              </h3>
              <p className="text-xs text-slate-500">
                {t('availableOnlyNotice')}
              </p>
            </div>

            {/* Availability Filter Switch */}
            <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl text-xs font-bold">
              <button
                onClick={() => setShowOnlyAvailable(true)}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  showOnlyAvailable
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                In-Stock Only
              </button>
              <button
                onClick={() => setShowOnlyAvailable(false)}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  !showOnlyAvailable
                    ? 'bg-slate-800 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Products
              </button>
            </div>
          </div>

          {matchedProducts.length === 0 ? (
            <div className="p-8 text-center text-slate-500 bg-slate-50 rounded-xl text-sm space-y-2">
              <PackageX className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="font-semibold">{t('noProductsFound')}</p>
              <p className="text-xs text-slate-400">
                Sellers can list available products in the Seller Dashboard to appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchedProducts.map((prod) => (
                <div
                  key={prod.id}
                  className={`p-5 rounded-2xl border transition-all flex flex-col justify-between space-y-4 ${
                    prod.isAvailable
                      ? 'bg-emerald-50/20 border-emerald-200 hover:shadow-md'
                      : 'bg-slate-100 border-slate-200 opacity-60'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold text-emerald-800 uppercase bg-emerald-100 px-2 py-0.5 rounded-md">
                          {prod.category}
                        </span>
                        <h4 className="font-bold text-slate-900 text-base mt-1.5">
                          {prod.productName}
                        </h4>
                      </div>

                      {prod.isAvailable ? (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 shrink-0">
                          🟢 {t('inStock')}
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 shrink-0">
                          🔴 {t('outOfStock')}
                        </span>
                      )}
                    </div>

                    <div className="text-xs space-y-1">
                      <p className="text-slate-600">
                        <span className="font-bold text-slate-800">{t('composition')}:</span> {prod.chemicalComposition}
                      </p>
                      <p className="text-slate-600 flex items-center gap-1">
                        <Store className="w-3.5 h-3.5 text-emerald-600 inline" />
                        <span className="font-bold text-slate-800">{prod.shopName}</span> ({prod.sellerLocation})
                      </p>
                    </div>

                    <p className="text-xs text-slate-600 italic bg-white p-2.5 rounded-lg border border-slate-200">
                      Dosage: {language === 'en' ? prod.dosageInstructionsEn : prod.dosageInstructionsTe}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] text-slate-400 block">{t('price')}</span>
                      <span className="text-lg font-extrabold text-emerald-700">
                        ₹{prod.pricePerUnit}
                      </span>
                      <span className="text-[10px] text-slate-400"> / {prod.unit}</span>
                    </div>

                    <a
                      href={`tel:${prod.contactPhone}`}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>{t('contactSeller')}</span>
                    </a>
                  </div>

                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
