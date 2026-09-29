import React, { useState, useMemo } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Crop, BuyerRequirement, CropVarietyDemand } from '../types';
import {
  Calculator,
  IndianRupee,
  Sprout,
  TrendingUp,
  Scale,
  Sparkles,
  ArrowRight,
  HelpCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface HarvestYieldEstimatorProps {
  crops: Crop[];
  buyerRequirements: BuyerRequirement[];
  selectedDistrict: string;
  onNavigateToMarket?: (cropId: string) => void;
  onNavigateToGuide?: (cropId: string, varietyId: string) => void;
}

interface BenchmarkData {
  typicalYieldQtlPerAcre: number;
  costPerAcre: number;
}

const CROP_BENCHMARKS: Record<string, BenchmarkData> = {
  rice: { typicalYieldQtlPerAcre: 30, costPerAcre: 24000 },
  chilli: { typicalYieldQtlPerAcre: 28, costPerAcre: 72000 },
  cotton: { typicalYieldQtlPerAcre: 15, costPerAcre: 28000 },
  maize: { typicalYieldQtlPerAcre: 35, costPerAcre: 21000 },
  turmeric: { typicalYieldQtlPerAcre: 24, costPerAcre: 50000 },
  groundnut: { typicalYieldQtlPerAcre: 13, costPerAcre: 18000 },
};

export const HarvestYieldEstimator: React.FC<HarvestYieldEstimatorProps> = ({
  crops,
  buyerRequirements,
  selectedDistrict,
  onNavigateToMarket,
  onNavigateToGuide,
}) => {
  const { language } = useLanguage();
  const isTe = language === 'te';

  // State
  const [selectedCropId, setSelectedCropId] = useState<string>('rice');
  const [selectedVarietyId, setSelectedVarietyId] = useState<string>('rice_1001');
  const [acres, setAcres] = useState<number>(2);
  const [customPrice, setCustomPrice] = useState<number | null>(null);

  // Active crop & variety objects
  const activeCrop = useMemo(
    () => crops.find((c) => c.id === selectedCropId) || crops[0],
    [crops, selectedCropId]
  );

  const activeVariety = useMemo(() => {
    if (!activeCrop) return null;
    return (
      activeCrop.varieties.find((v) => v.id === selectedVarietyId) ||
      activeCrop.varieties[0]
    );
  }, [activeCrop, selectedVarietyId]);

  // Update variety when crop changes
  const handleCropChange = (cropId: string) => {
    setSelectedCropId(cropId);
    const targetCrop = crops.find((c) => c.id === cropId);
    if (targetCrop && targetCrop.varieties.length > 0) {
      setSelectedVarietyId(targetCrop.varieties[0].id);
      setCustomPrice(null);
    }
  };

  // Find local active buyer offer for this crop/variety
  const matchingBuyerDeal = useMemo(() => {
    return buyerRequirements.find(
      (b) =>
        b.cropId === selectedCropId &&
        (b.procurementDistrict.toLowerCase() === selectedDistrict.toLowerCase() ||
          b.status === 'active')
    );
  }, [buyerRequirements, selectedCropId, selectedDistrict]);

  // Pricing: use custom if entered, else matching deal, else variety average
  const benchmarkPrice = matchingBuyerDeal
    ? matchingBuyerDeal.offeredPricePerQuintal
    : activeVariety?.averagePricePerQuintal || 2600;

  const currentPricePerQtl = customPrice !== null ? customPrice : benchmarkPrice;

  // Benchmark yield & cost
  const benchmark = CROP_BENCHMARKS[selectedCropId] || {
    typicalYieldQtlPerAcre: 25,
    costPerAcre: 22000,
  };

  // Calculations
  const totalYieldQuintals = Math.round(benchmark.typicalYieldQtlPerAcre * acres);
  const totalGrossRevenue = Math.round(totalYieldQuintals * currentPricePerQtl);
  const totalCost = Math.round(benchmark.costPerAcre * acres);
  const estimatedNetProfit = Math.round(totalGrossRevenue - totalCost);
  const profitPerAcre = acres > 0 ? Math.round(estimatedNetProfit / acres) : 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs hover:shadow-sm transition-all space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span>{isTe ? 'దిగుబడి & ఆదాయ అంచనా కాలిక్యులేటర్' : 'Harvest Yield & Revenue Estimator'}</span>
            </h3>
            <p className="text-[11px] text-slate-500">
              {isTe
                ? 'రకం, సాగు విస్తీర్ణం మరియు మార్కెట్ కొనుగోలు ధరల ఆధారంగా లాభాల అంచనా.'
                : 'Calculate potential yield and net revenue based on acreage and active mandi trade prices.'}
            </p>
          </div>
        </div>

        {matchingBuyerDeal && (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 self-start sm:self-auto">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>
              {isTe
                ? `మార్కెట్ ఆఫర్: ₹${matchingBuyerDeal.offeredPricePerQuintal}/క్వి.`
                : `Live Mandi Deal: ₹${matchingBuyerDeal.offeredPricePerQuintal}/Qtl`}
            </span>
          </span>
        )}
      </div>

      {/* Input Controls: Crop, Variety & Acreage */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* 1. Crop Selection */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block">
            {isTe ? 'పంటను ఎంచుకోండి' : '1. Select Crop'}
          </label>
          <select
            value={selectedCropId}
            onChange={(e) => handleCropChange(e.target.value)}
            className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-600 focus:outline-hidden transition-all cursor-pointer"
          >
            {crops.map((c) => (
              <option key={c.id} value={c.id}>
                {c.icon} {isTe ? c.nameTe : c.nameEn}
              </option>
            ))}
          </select>
        </div>

        {/* 2. Variety Selection */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block">
            {isTe ? 'విత్తన రకం' : '2. Crop Variety'}
          </label>
          <select
            value={selectedVarietyId}
            onChange={(e) => {
              setSelectedVarietyId(e.target.value);
              setCustomPrice(null);
            }}
            className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-600 focus:outline-hidden transition-all cursor-pointer"
          >
            {activeCrop?.varieties.map((v) => (
              <option key={v.id} value={v.id}>
                {v.varietyName}
              </option>
            ))}
          </select>
        </div>

        {/* 3. Cultivated Area (Acres) */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700">
              {isTe ? 'సాగు విస్తీర్ణం (ఎకరాలు)' : '3. Cultivated Area (Acres)'}
            </label>
            <span className="text-xs font-black text-emerald-800">
              {acres} {acres === 1 ? 'Acre' : 'Acres'}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 5, 10].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setAcres(num)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  acres === num
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {num} {isTe ? 'ఎ.' : 'Ac'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Price Customizer Pill (Optional Adjustment) */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-150 text-xs">
        <div className="flex items-center gap-2">
          <IndianRupee className="w-4 h-4 text-emerald-700" />
          <span className="text-slate-600 font-medium">
            {isTe ? 'అంచనా కొనుగోలు ధర (క్వింటాలుకు):' : 'Expected Market Rate (per Qtl):'}
          </span>
          <span className="font-extrabold text-slate-900">
            ₹{currentPricePerQtl.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <span className="text-[11px] text-slate-600 font-semibold">
            {isTe ? 'ధర మార్చండి:' : 'Adjust:'}
          </span>
          <input
            type="number"
            value={currentPricePerQtl}
            onChange={(e) => setCustomPrice(Math.max(100, Number(e.target.value)))}
            step="50"
            className="w-24 px-2 py-1 text-xs font-bold rounded-lg border border-slate-300 bg-white focus:outline-hidden focus:border-emerald-600 text-right"
          />
          {customPrice !== null && (
            <button
              onClick={() => setCustomPrice(null)}
              className="text-[10px] text-slate-600 hover:text-slate-900 font-semibold underline ml-1 cursor-pointer"
            >
              {isTe ? 'రీసెట్' : 'Reset'}
            </button>
          )}
        </div>
      </div>

      {/* Output KPI Cards: Clean, High Contrast Results */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Total Harvest Yield */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block">
            {isTe ? 'అంచనా దిగుబడి' : 'Total Expected Yield'}
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-black text-slate-900">
              {totalYieldQuintals}
            </span>
            <span className="text-xs font-bold text-slate-600">
              {isTe ? 'క్వింటాళ్లు' : 'Quintals'}
            </span>
          </div>
          <span className="text-[10px] text-slate-600 block font-medium">
            ~{Math.round((totalYieldQuintals * 100) / 75)} {isTe ? 'సంచులు (75kg)' : 'Bags (75kg)'}
          </span>
        </div>

        {/* Gross Revenue */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block">
            {isTe ? 'మొత్తం స్థూల రాబడి' : 'Gross Market Value'}
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-black text-slate-900">
              ₹{totalGrossRevenue.toLocaleString()}
            </span>
          </div>
          <span className="text-[10px] text-slate-600 block font-medium">
            @{currentPricePerQtl}/Qtl
          </span>
        </div>

        {/* Cultivation Cost */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block">
            {isTe ? 'సాగు ఖర్చుల అంచనా' : 'Estimated Cultivation Cost'}
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-black text-slate-700">
              ₹{totalCost.toLocaleString()}
            </span>
          </div>
          <span className="text-[10px] text-slate-600 block font-medium">
            ~₹{benchmark.costPerAcre.toLocaleString()} / {isTe ? 'ఎకరం' : 'Acre'}
          </span>
        </div>

        {/* Net Profit */}
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 block">
            {isTe ? 'నికర లాభం (Net Profit)' : 'Estimated Net Profit'}
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-black text-emerald-900">
              ₹{estimatedNetProfit.toLocaleString()}
            </span>
          </div>
          <span className="text-[10px] font-extrabold text-emerald-800 block">
            +₹{profitPerAcre.toLocaleString()} / {isTe ? 'ఎకరానికి నికర లాభం' : 'Acre Net'}
          </span>
        </div>
      </div>

      {/* Action Links */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100 text-xs">
        <span className="text-[11px] text-slate-600">
          {isTe
            ? '💡 విశ్వసనీయ వ్యవసాయ విశ్వవిద్యాలయాల ప్రామాణిక వివరాల ఆధారంగా లెక్కించబడింది.'
            : '💡 Based on regional agricultural university agronomy benchmarks & mandi rates.'}
        </span>

        <div className="flex items-center gap-2">
          {onNavigateToGuide && (
            <button
              onClick={() => onNavigateToGuide(selectedCropId, selectedVarietyId)}
              className="text-xs font-bold text-slate-700 hover:text-emerald-700 transition-colors cursor-pointer"
            >
              {isTe ? 'సాగు పద్ధతి చూడండి' : 'View Farming Steps'}
            </button>
          )}

          {onNavigateToMarket && (
            <button
              onClick={() => onNavigateToMarket(selectedCropId)}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1 transition-all cursor-pointer shadow-xs"
            >
              <span>{isTe ? 'కొనుగోలుదారులను చూడండి' : 'Find Buyers'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
