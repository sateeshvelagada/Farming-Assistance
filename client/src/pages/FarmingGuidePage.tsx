import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { mockFarmingGuides, getFarmingGuide } from '../data/mockGuidance';
import { mockCrops } from '../data/mockCrops';
import {
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  Sprout,
  Droplets,
  Calendar,
  Award
} from 'lucide-react';

interface FarmingGuidePageProps {
  initialCropId?: string;
  initialVarietyId?: string;
  onBack: () => void;
  onNavigateToDisease: (cropId: string) => void;
  onStartFarmingCrop?: (cropId: string, varietyId: string) => void;
}

export const FarmingGuidePage: React.FC<FarmingGuidePageProps> = ({
  initialCropId = 'rice',
  initialVarietyId = 'rice_1001',
  onBack,
  onNavigateToDisease,
  onStartFarmingCrop,
}) => {
  const { t, language } = useLanguage();
  const [selectedCropId, setSelectedCropId] = useState(initialCropId);
  const [selectedVarietyId, setSelectedVarietyId] = useState(initialVarietyId);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [trackingStarted, setTrackingStarted] = useState(false);

  const selectedCrop = mockCrops.find((c) => c.id === selectedCropId) || mockCrops[0];

  // Retrieve guide reliably for any crop and variety
  const guide = getFarmingGuide(selectedCropId, selectedVarietyId);

  const handleCropChange = (cId: string) => {
    setSelectedCropId(cId);
    const cropObj = mockCrops.find((c) => c.id === cId);
    if (cropObj && cropObj.varieties.length > 0) {
      setSelectedVarietyId(cropObj.varieties[0].id);
    }
    setActiveStepIndex(0);
  };

  const handleStartTracking = () => {
    if (onStartFarmingCrop) {
      onStartFarmingCrop(selectedCropId, selectedVarietyId);
    }
    setTrackingStarted(true);
    setTimeout(() => setTrackingStarted(false), 3000);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-slate-50 py-4 sm:py-8 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
        
        {/* BACK BUTTON & HEADER */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-900 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('backToDashboard')}</span>
          </button>

          <button
            onClick={() => onNavigateToDisease(selectedCrop.id)}
            className="inline-flex items-center gap-2 text-xs font-bold text-rose-800 bg-rose-50 hover:bg-rose-100 px-3.5 py-2 rounded-xl border border-rose-200 transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-rose-600" />
            <span>{t('checkDiseaseFertilizers')}</span>
          </button>
        </div>

        {/* CROP & VARIETY SELECTOR BAR */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <span className="text-4xl">{selectedCrop.icon}</span>
            <div>
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">
                {t('farmingGuideTitle')}
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {language === 'en' ? selectedCrop.nameEn : selectedCrop.nameTe}
              </h1>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            {/* Crop Select */}
            <select
              value={selectedCropId}
              onChange={(e) => handleCropChange(e.target.value)}
              className="w-full sm:w-48 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-hidden"
            >
              {mockCrops.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icon} {language === 'en' ? c.nameEn : c.nameTe}
                </option>
              ))}
            </select>

            {/* Variety Select */}
            <select
              value={selectedVarietyId}
              onChange={(e) => {
                setSelectedVarietyId(e.target.value);
                setActiveStepIndex(0);
              }}
              className="w-full sm:w-56 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-hidden"
            >
              {selectedCrop.varieties.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.varietyName}
                </option>
              ))}
            </select>

            {/* Start / Add to My Active Farming Crops Button */}
            <button
              onClick={handleStartTracking}
              className={`w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm ${
                trackingStarted
                  ? 'bg-emerald-700 text-white'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              <Sprout className="w-4 h-4" />
              <span>
                {trackingStarted
                  ? (language === 'en' ? '✓ Farming Added!' : '✓ సాగులో చేర్చబడింది!')
                  : (language === 'en' ? 'Start Farming This Crop' : 'ఈ పంట సాగును ప్రారంభించండి')}
              </span>
            </button>
          </div>
        </div>

        {/* CROP OVERVIEW SUMMARY CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-100 text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-emerald-800">
              <Calendar className="w-4 h-4 text-emerald-600" />
              <span>{t('totalDuration')}</span>
            </div>
            <span className="text-base font-extrabold text-slate-900 block">
              {guide.totalDurationDays} {t('days')}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-blue-50/80 border border-blue-100 text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-blue-800">
              <Award className="w-4 h-4 text-blue-600" />
              <span>{t('expectedYield')}</span>
            </div>
            <span className="text-base font-extrabold text-slate-900 block">
              {language === 'en' ? guide.expectedYieldPerAcreEn : guide.expectedYieldPerAcreTe}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-100 text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-amber-800">
              <Sprout className="w-4 h-4 text-amber-600" />
              <span>{t('idealSoil')}</span>
            </div>
            <span className="text-xs font-medium text-slate-700 block line-clamp-2">
              {language === 'en' ? guide.idealSoilEn : guide.idealSoilTe}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-purple-50/80 border border-purple-100 text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-purple-800">
              <Droplets className="w-4 h-4 text-purple-600" />
              <span>{t('waterRequirement')}</span>
            </div>
            <span className="text-xs font-medium text-slate-700 block line-clamp-2">
              {language === 'en' ? guide.waterRequirementEn : guide.waterRequirementTe}
            </span>
          </div>
        </div>

        {/* 12-STEP CULTIVATION TIMELINE PROGRESS BAR */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              12-Step Cultivation Lifecycle
            </h2>
            <span className="text-xs text-slate-500">
              Step {activeStepIndex + 1} of {guide.steps.length}
            </span>
          </div>

          {/* Step Selector Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {guide.steps.map((step, idx) => (
              <button
                key={step.stepNumber}
                onClick={() => setActiveStepIndex(idx)}
                className={`px-3 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
                  activeStepIndex === idx
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {step.stepNumber < 10 ? `0${step.stepNumber}` : step.stepNumber}. {language === 'en' ? step.titleEn : step.titleTe}
              </button>
            ))}
          </div>
        </div>

        {/* ACTIVE STEP DETAILED CARD */}
        {guide.steps[activeStepIndex] && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white font-extrabold text-xl flex items-center justify-center shrink-0">
                  {guide.steps[activeStepIndex].stepNumber < 10
                    ? `0${guide.steps[activeStepIndex].stepNumber}`
                    : guide.steps[activeStepIndex].stepNumber}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {language === 'en'
                      ? guide.steps[activeStepIndex].titleEn
                      : guide.steps[activeStepIndex].titleTe}
                  </h3>
                  <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {language === 'en'
                      ? guide.steps[activeStepIndex].durationEn
                      : guide.steps[activeStepIndex].durationTe}
                  </span>
                </div>
              </div>

              {/* Step Navigation Buttons */}
              <div className="flex items-center gap-2">
                <button
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 disabled:opacity-40 hover:bg-slate-50 transition-colors"
                >
                  Previous
                </button>
                <button
                  disabled={activeStepIndex === guide.steps.length - 1}
                  onClick={() => setActiveStepIndex((prev) => Math.min(guide.steps.length - 1, prev + 1))}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold disabled:opacity-40 hover:bg-emerald-700 transition-colors"
                >
                  Next Step
                </button>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-slate-700 leading-relaxed font-medium">
              {language === 'en'
                ? guide.steps[activeStepIndex].descriptionEn
                : guide.steps[activeStepIndex].descriptionTe}
            </p>

            {/* Step Field Visual Illustration Photo */}
            <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80 w-full border border-slate-200 bg-slate-100 shadow-xs group">
              <img
                key={`${guide.varietyId}_step_${activeStepIndex}`}
                src={
                  guide.steps[activeStepIndex].image ||
                  '/images/village_land_prep.jpg'
                }
                alt={guide.steps[activeStepIndex].titleEn}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src =
                    '/images/village_land_prep.jpg';
                }}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/85 via-slate-900/40 to-transparent p-4 sm:p-5 text-white flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-extrabold text-emerald-300 uppercase tracking-wider block">
                    {language === 'en' ? 'Field Stage Visual Reference' : 'ఈ దశలో పంట రూపం / ఫోటో'}
                  </span>
                  <span className="text-sm font-bold mt-0.5 block">
                    {language === 'en' ? guide.steps[activeStepIndex].titleEn : guide.steps[activeStepIndex].titleTe}
                  </span>
                </div>
                <span className="px-3 py-1 rounded-lg bg-white/20 backdrop-blur-xs text-xs font-bold">
                  {language === 'en' ? guide.steps[activeStepIndex].durationEn : guide.steps[activeStepIndex].durationTe}
                </span>
              </div>
            </div>

            {/* CORRECT WAY TO EXECUTE & MISTAKES TO AVOID SECTION */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Box 1: The Correct Method */}
              <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2.5 shadow-xs">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                      {language === 'en' ? 'How To Do It The Correct Way' : 'సరైన పద్ధతి (Correct Way To Do)'}
                    </h4>
                    <span className="text-[11px] text-emerald-700 font-medium">
                      {language === 'en' ? 'Standard Field Protocol' : 'క్షేత్రస్థాయిలో పాటించవలసిన విధానం'}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-800 leading-relaxed font-medium bg-white/80 p-3 rounded-xl border border-emerald-100">
                  {language === 'en'
                    ? guide.steps[activeStepIndex].correctMethodEn || guide.steps[activeStepIndex].descriptionEn
                    : guide.steps[activeStepIndex].correctMethodTe || guide.steps[activeStepIndex].descriptionTe}
                </p>
              </div>

              {/* Box 2: Common Mistakes to Avoid */}
              <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2.5 shadow-xs">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-600 text-white flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                      {language === 'en' ? 'Common Mistakes & What to Avoid' : 'చేయకూడని తప్పులు - జాగ్రత్తలు'}
                    </h4>
                    <span className="text-[11px] text-amber-700 font-medium">
                      {language === 'en' ? 'Prevent yield and crop damage' : 'పంట నష్టాన్ని నివారించే సూచనలు'}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-800 leading-relaxed font-medium bg-white/80 p-3 rounded-xl border border-amber-100">
                  {language === 'en'
                    ? guide.steps[activeStepIndex].mistakesToAvoidEn || 'Follow recommended spacing, depth, and timely schedule strictly.'
                    : guide.steps[activeStepIndex].mistakesToAvoidTe || 'సరైన మోతాదు, లోతు మరియు సమయాన్ని తప్పక పాటించండి.'}
                </p>
              </div>
            </div>

            {/* Recommended Practices */}
            <div className="space-y-3 bg-slate-50 p-5 rounded-xl border border-slate-200">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{t('keyPractices')}</span>
              </h4>

              <ul className="space-y-2 text-xs text-slate-700 font-medium">
                {(language === 'en'
                  ? guide.steps[activeStepIndex].keyPracticesEn
                  : guide.steps[activeStepIndex].keyPracticesTe
                ).map((practice, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{practice}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
