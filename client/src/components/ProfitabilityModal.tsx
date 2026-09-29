import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { CropVarietyDemand } from '../types';
import { X, TrendingUp, CheckCircle, Scale, AlertCircle } from 'lucide-react';

interface ProfitabilityModalProps {
  varieties: CropVarietyDemand[];
  cropName: string;
  onClose: () => void;
  onSelectGuide: (varietyId: string) => void;
}

export const ProfitabilityModal: React.FC<ProfitabilityModalProps> = ({
  varieties,
  cropName,
  onClose,
  onSelectGuide,
}) => {
  const { t, language } = useLanguage();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-emerald-100 overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="bg-emerald-700 px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Scale className="w-6 h-6 text-emerald-200" />
            <div>
              <h3 className="text-lg font-bold">
                {t('compareVarieties')} — {cropName}
              </h3>
              <p className="text-xs text-emerald-100">
                {language === 'en'
                  ? 'Side-by-side comparison of buyer prices, market demand & estimated profitability'
                  : 'కొనుగోలుదారుల ధరలు, డిమాండ్ మరియు అంచనా వేసిన లాభాల పోలిక'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-emerald-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              {language === 'en'
                ? 'Tip: Varieties with High Buyer Demand consistently yield 15-25% higher market prices upon harvest. Select a variety to view its step-by-step cultivation guide.'
                : 'సూచన: ఎక్కువ కొనుగోలుదారుల డిమాండ్ ఉన్న పంట రకాలకు కోత సమయంలో 15-25% మెరుగైన మార్కెట్ ధరలు లభిస్తాయి.'}
            </p>
          </div>

          {/* Variety Comparison Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {varieties.map((v) => (
              <div
                key={v.id}
                className="bg-emerald-50/50 rounded-xl p-5 border border-emerald-200 hover:border-emerald-400 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h4 className="font-bold text-gray-900 text-base leading-snug">
                      {v.varietyName}
                    </h4>
                    {v.demandLevel === 'high' && (
                      <span className="shrink-0 px-2 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-700 border border-rose-200">
                        🔥 High Demand
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center justify-between py-1.5 border-b border-emerald-100">
                      <span className="text-gray-600">{t('offeredPrice')}</span>
                      <span className="font-bold text-emerald-700 text-base">
                        ₹{v.averagePricePerQuintal} <span className="text-xs font-normal text-gray-500">/ Qtl</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-1.5 border-b border-emerald-100">
                      <span className="text-gray-600">{t('activeBuyersCount')}</span>
                      <span className="font-semibold text-gray-900">
                        {v.activeBuyerCount} Buyers
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-1.5 border-b border-emerald-100">
                      <span className="text-gray-600">{t('totalDuration')}</span>
                      <span className="font-semibold text-gray-900">
                        {v.durationDays} {t('days')}
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-1.5">
                      <span className="text-gray-600">{t('estimatedProfit')}</span>
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-800 text-xs bg-emerald-100 px-2 py-0.5 rounded-md">
                        <TrendingUp className="w-3.5 h-3.5" />
                        {v.estimatedProfitability === 'very_high' ? 'Very High (అత్యధికం)' : 'High (ఎక్కువ)'}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-600 mb-4 italic">
                    "{language === 'en' ? v.descriptionEn : v.descriptionTe}"
                  </p>
                </div>

                <button
                  onClick={() => {
                    onSelectGuide(v.id);
                    onClose();
                  }}
                  className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>{t('viewFarmingGuide')}</span>
                </button>
              </div>
            ))}
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {t('close')}
          </button>
        </div>

      </div>
    </div>
  );
};
