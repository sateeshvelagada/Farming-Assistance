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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#173a2d]/65 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-[#e4dfd3] overflow-hidden my-8">
        {/* Modal Header */}
        <div className="bg-[#1f4e3d] px-6 py-4 text-white flex items-center justify-between border-b-2 border-[#f7c35f]">
          <div className="flex items-center gap-2.5">
            <Scale className="w-6 h-6 text-[#f7c35f]" />
            <div>
              <h3 className="text-lg font-bold">
                {t('compareVarieties')} — {cropName}
              </h3>
              <p className="text-xs text-[#d5dfd9]">
                {language === 'en'
                  ? 'Side-by-side comparison of buyer prices, market demand & estimated profitability'
                  : 'కొనుగోలుదారుల ధరలు, డిమాండ్ మరియు అంచనా వేసిన లాభాల పోలిక'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#255946] hover:bg-[#173a2d] text-[#f7c35f] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto bg-[#f6f5f2]">
          <div className="p-4 rounded-xl bg-[#fdf5e2] border border-[#f7c35f] text-[#1f2c27] text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#b77e16] shrink-0 mt-0.5" />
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
                className="bg-white rounded-xl p-5 border border-[#e4dfd3] hover:border-[#49a760] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h4 className="font-bold text-[#255946] text-base leading-snug">
                      {v.varietyName}
                    </h4>
                    {v.demandLevel === 'high' && (
                      <span className="shrink-0 px-2 py-0.5 rounded-full text-xs font-bold bg-[#fdf5e2] text-[#8a5d0c] border border-[#f7c35f]">
                        🔥 High Demand
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center justify-between py-1.5 border-b border-[#e4dfd3]">
                      <span className="text-[#68746f]">{t('offeredPrice')}</span>
                      <span className="font-bold text-[#255946] text-base">
                        ₹{v.averagePricePerQuintal} <span className="text-xs font-normal text-[#68746f]">/ Qtl</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-1.5 border-b border-[#e4dfd3]">
                      <span className="text-[#68746f]">{t('activeBuyersCount')}</span>
                      <span className="font-semibold text-[#1f2c27]">
                        {v.activeBuyerCount} Buyers
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-1.5 border-b border-[#e4dfd3]">
                      <span className="text-[#68746f]">{t('totalDuration')}</span>
                      <span className="font-semibold text-[#1f2c27]">
                        {v.durationDays} {t('days')}
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-1.5">
                      <span className="text-[#68746f]">{t('estimatedProfit')}</span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#255946] text-xs bg-[#49a760]/15 px-2 py-0.5 rounded-md">
                        <TrendingUp className="w-3.5 h-3.5 text-[#49a760]" />
                        {v.estimatedProfitability === 'very_high' ? 'Very High (అత్యధికం)' : 'High (ఎక్కువ)'}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#68746f] mb-4 italic">
                    "{language === 'en' ? v.descriptionEn : v.descriptionTe}"
                  </p>
                </div>

                <button
                  onClick={() => {
                    onSelectGuide(v.id);
                    onClose();
                  }}
                  className="w-full py-2.5 px-4 bg-[#49a760] hover:bg-[#3c8e50] text-white rounded-lg text-sm font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>{t('viewFarmingGuide')}</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-white px-6 py-3 border-t border-[#e4dfd3] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm font-bold text-[#255946] bg-[#f6f5f2] border border-[#e4dfd3] rounded-lg hover:bg-[#ece9e0] transition-colors cursor-pointer"
          >
            {t('close')}
          </button>
        </div>
      </div>
    </div>
  );
};
