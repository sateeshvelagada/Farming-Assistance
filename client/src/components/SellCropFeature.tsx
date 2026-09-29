import React, { useState, useMemo } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  User,
  BuyerRequirement,
  SellOfferDeal,
} from '../types';
import { mockCrops } from '../data/mockCrops';
import {
  MapPin,
  PhoneCall,
  MessageSquare,
  CheckCircle2,
  Search,
  ArrowLeft,
  X,
  UserCheck,
  TrendingUp,
  Sprout,
} from 'lucide-react';

export interface SellAvailableCrop {
  id: string;
  nameEn: string;
  nameTe: string;
  category: string;
  varietyName: string;
  district: string;
  marketRatePerQuintal: number;
  icon: string;
}

const DEFAULT_CROPS_FOR_SALE: SellAvailableCrop[] = mockCrops.map((c) => ({
  id: c.id,
  nameEn: c.nameEn,
  nameTe: c.nameTe,
  category: c.category,
  varietyName: c.varieties[0]?.varietyName || 'Hybrid',
  district: c.suitableDistricts[0] || 'Andhra Pradesh',
  marketRatePerQuintal: c.varieties[0]?.averagePricePerQuintal || 2500,
  icon: c.icon,
}));

interface SellCropFeatureProps {
  currentUser: User | null;
  buyerRequirements: BuyerRequirement[];
  farmerCrops?: any[];
  selectedDistrict: string;
  initialCropId?: string;
  onAddFarmerCrop?: (crop: any) => void;
  onDeleteFarmerCrop?: (cropId: string) => void;
  onUpdateFarmerCropStatus?: (cropId: string, status: any) => void;
  onInitiateDeal: (deal: Omit<SellOfferDeal, 'id' | 'createdAt'>) => void;
  onNavigateToBuySection?: () => void;
}

export const SellCropFeature: React.FC<SellCropFeatureProps> = ({
  currentUser,
  buyerRequirements,
  selectedDistrict,
  initialCropId,
  onInitiateDeal,
}) => {
  const { language } = useLanguage();
  const isTe = language === 'te';

  // Selected crop ID (null means showing all available crops for selling)
  const [selectedCropId, setSelectedCropId] = useState<string | null>(initialCropId || null);
  const [cropSearch, setCropSearch] = useState('');

  // Proposal modal state
  const [proposalBuyer, setProposalBuyer] = useState<BuyerRequirement | null>(null);
  const [proposalQuantity, setProposalQuantity] = useState<number>(50);
  const [proposalNote, setProposalNote] = useState<string>('Ready for pickup within 2-3 days');
  const [proposalSuccess, setProposalSuccess] = useState<SellOfferDeal | null>(null);

  // Available crops for selling
  const availableCrops = DEFAULT_CROPS_FOR_SALE;

  // Count active real buyers who published requirements for each crop (NO default buyers)
  const realBuyerCountByCrop = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const crop of availableCrops) {
      counts[crop.id] = 0;
    }

    for (const req of buyerRequirements) {
      if (req.status && req.status !== 'active') continue;
      const reqCropId = (req.cropId || '').toLowerCase().trim();
      const reqNameEn = (req.cropNameEn || '').toLowerCase().trim();
      const reqNameTe = (req.cropNameTe || '').toLowerCase().trim();

      for (const crop of availableCrops) {
        const cId = crop.id.toLowerCase().trim();
        const cNameEn = crop.nameEn.toLowerCase().trim();
        const cNameTe = crop.nameTe.toLowerCase().trim();

        if (
          reqCropId === cId ||
          reqNameEn.includes(cId) ||
          cId.includes(reqCropId) ||
          cNameEn.includes(reqNameEn) ||
          reqNameEn.includes(cNameEn) ||
          reqNameTe.includes(cNameTe)
        ) {
          counts[crop.id] = (counts[crop.id] || 0) + 1;
        }
      }
    }
    return counts;
  }, [availableCrops, buyerRequirements]);

  // Filter crops by search query
  const filteredCrops = useMemo(() => {
    if (!cropSearch.trim()) return availableCrops;
    const q = cropSearch.toLowerCase().trim();
    return availableCrops.filter(
      (c) =>
        c.nameEn.toLowerCase().includes(q) ||
        c.nameTe.toLowerCase().includes(q) ||
        c.varietyName.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.district.toLowerCase().includes(q)
    );
  }, [availableCrops, cropSearch]);

  // Selected crop object
  const selectedCrop = useMemo(() => {
    if (!selectedCropId) return null;
    return availableCrops.find((c) => c.id === selectedCropId) || null;
  }, [availableCrops, selectedCropId]);

  // Active buyers who published offers ONLY for the selected crop
  const activeCropBuyers = useMemo(() => {
    if (!selectedCrop) return [];

    const selId = selectedCrop.id.toLowerCase().trim();
    const selEn = selectedCrop.nameEn.toLowerCase().trim();
    const selTe = selectedCrop.nameTe.toLowerCase().trim();

    return buyerRequirements.filter((req) => {
      if (req.status && req.status !== 'active') return false;
      const reqCropId = (req.cropId || '').toLowerCase().trim();
      const reqCropEn = (req.cropNameEn || '').toLowerCase().trim();
      const reqCropTe = (req.cropNameTe || '').toLowerCase().trim();

      return (
        reqCropId === selId ||
        reqCropEn.includes(selId) ||
        selId.includes(reqCropId) ||
        selEn.includes(reqCropEn) ||
        reqCropEn.includes(selEn) ||
        reqCropTe.includes(selTe)
      );
    });
  }, [selectedCrop, buyerRequirements]);

  // Handle proposal submission
  const handleSubmitProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!proposalBuyer) return;

    const newDeal: Omit<SellOfferDeal, 'id' | 'createdAt'> = {
      requirementId: proposalBuyer.id,
      buyerId: proposalBuyer.buyerId,
      buyerName: proposalBuyer.buyerName,
      buyerCompany: proposalBuyer.buyerCompany,
      buyerPhone: proposalBuyer.contactPhone,
      buyerLocation: proposalBuyer.procurementDistrict || proposalBuyer.buyerLocation,
      sellerId: currentUser?.id || `farmer_${Date.now()}`,
      sellerName: currentUser?.name || (isTe ? 'రైతు' : 'Farmer'),
      sellerPhone: currentUser?.phone || '9848011222',
      sellerLocation: currentUser?.location || selectedDistrict || 'Guntur',
      cropName: proposalBuyer.cropNameEn,
      varietyName: proposalBuyer.varietyName,
      offeredPricePerQuintal: proposalBuyer.offeredPricePerQuintal,
      agreedQuantityQuintals: Number(proposalQuantity) || 50,
      sellerMessage: proposalNote,
      status: 'request_sent',
    };

    onInitiateDeal(newDeal);
    setProposalSuccess({
      ...newDeal,
      id: `deal_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    });
    setProposalBuyer(null);
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Top Header */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            {isTe ? 'పంట అమ్మకాలు' : 'Sell Crops'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {isTe
              ? 'అడ్మిన్ కాన్ఫిగర్ చేసిన పంటను ఎంచుకోండి → ఆ పంటను కొనడానికి కొనుగోలుదారులు ప్రచురించిన ఆఫర్లు మరియు ఫోన్ నంబర్లు చూడండి.'
              : 'Select a crop to view active buyers who published buying offers and contact them directly.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1.5">
            <Sprout className="w-3.5 h-3.5 text-emerald-600" />
            <span>
              {availableCrops.length} {isTe ? 'పంటలు అందుబాటులో ఉన్నాయి' : 'Crops Configured'}
            </span>
          </span>
        </div>
      </div>

      {/* Success Toast */}
      {proposalSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 space-y-2 animate-fadeIn shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-extrabold text-xs sm:text-sm text-slate-900">
                {isTe ? 'అమ్మకం ప్రతిపాదన పంపబడింది!' : 'Offer Proposal Sent to Buyer!'}
              </span>
            </div>
            <button
              onClick={() => setProposalSuccess(null)}
              className="text-slate-400 hover:text-slate-600 font-bold text-xs"
            >
              ✕
            </button>
          </div>
          <p className="text-xs text-slate-700">
            {isTe
              ? `${proposalSuccess.buyerName} (${proposalSuccess.buyerPhone}) కు మీ పంట అమ్మకం ప్రతిపాదన నమోదయింది. వెంటనే కాల్ చేయండి:`
              : `Your offer for ${proposalSuccess.cropName} (${proposalSuccess.agreedQuantityQuintals} Qtl) is sent to ${proposalSuccess.buyerName}:`}
          </p>
          <div className="flex items-center gap-2 pt-1">
            <a
              href={`tel:${proposalSuccess.buyerPhone}`}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>📞 {proposalSuccess.buyerPhone}</span>
            </a>
            <a
              href={`https://wa.me/91${proposalSuccess.buyerPhone.replace(/\D/g, '')}?text=${encodeURIComponent(
                `Hello ${proposalSuccess.buyerName}, I saw your purchase offer for ${proposalSuccess.cropName} on Rythu Mitra. I have ${proposalSuccess.agreedQuantityQuintals} Quintals available at Rs. ${proposalSuccess.offeredPricePerQuintal}/Qtl.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center gap-1 border border-emerald-300"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
              <span>💬 WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      {/* =========================================================================
          VIEW 1: ALL CROPS SET BY ADMIN FOR SELLING
         ========================================================================= */}
      {!selectedCrop && (
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 space-y-4 shadow-xs">
          {/* Search bar */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={isTe ? 'పంట పేరు లేదా రకంతో వెతకండి...' : 'Search crop or variety...'}
              value={cropSearch}
              onChange={(e) => setCropSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 placeholder:text-slate-400 outline-hidden focus:border-emerald-500 focus:bg-white"
            />
          </div>

          {/* Empty state if admin hasn't added any crops yet */}
          {availableCrops.length === 0 ? (
            <div className="p-10 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300 space-y-2.5">
              <Sprout className="w-12 h-12 text-slate-400 mx-auto" />
              <h3 className="text-sm font-bold text-slate-800">
                {isTe ? 'అడ్మిన్ ఇంకా పంటలను కాన్ఫిగర్ చేయలేదు' : 'No Crops Configured by Admin Yet'}
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {isTe
                  ? 'అడ్మిన్ డాష్‌బోర్డ్ నుండి పంటలు, రకాలు మరియు మార్కెట్ రేట్లను సెట్ చేసిన తర్వాత మాత్రమే అవి ఇక్కడ కనిపిస్తాయి.'
                  : 'Crops configured by the Admin will appear here directly with market benchmark rates.'}
              </p>
            </div>
          ) : (
            /* Grid of admin-configured crops */
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
              {filteredCrops.map((crop) => {
                const count = realBuyerCountByCrop[crop.id] || 0;

                return (
                  <button
                    key={crop.id}
                    onClick={() => setSelectedCropId(crop.id)}
                    className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-emerald-500 hover:shadow-md text-left transition-all flex flex-col justify-between cursor-pointer group"
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <span className="text-3xl block mb-2 transition-transform group-hover:scale-110">
                          {crop.icon || '🌾'}
                        </span>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 truncate max-w-[85px]">
                          {crop.district}
                        </span>
                      </div>

                      <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 leading-tight">
                        {isTe ? crop.nameTe : crop.nameEn}
                      </h4>
                      <p className="text-[11px] text-slate-500 font-semibold mt-0.5 truncate">
                        {crop.varietyName}
                      </p>
                    </div>

                    <div className="mt-3.5 pt-2.5 border-t border-slate-100 space-y-2">
                      {/* Market Rate set by Admin */}
                      <div className="bg-emerald-50/80 p-2 rounded-xl border border-emerald-100">
                        <span className="text-[9px] font-bold text-emerald-800 uppercase block">
                          {isTe ? 'మార్కెట్ రేటు:' : 'Market Rate:'}
                        </span>
                        <span className="text-xs sm:text-sm font-black text-slate-900">
                          ₹{crop.marketRatePerQuintal?.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium ml-1">/ Qtl</span>
                      </div>

                      {/* Active Buyer count */}
                      <div className="flex items-center justify-between">
                        {count > 0 ? (
                          <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
                            <span>
                              {count} {isTe ? 'కొనుగోలుదారులు' : 'Buyers'}
                            </span>
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-400">
                            {isTe ? '0 ఆఫర్లు' : '0 Buyers'}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
          VIEW 2: ACTIVE REAL BUYERS FOR THE SELECTED CROP
         ========================================================================= */}
      {selectedCrop && (
        <div className="space-y-4">
          {/* Header for Selected Crop */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSelectedCropId(null)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-emerald-700 bg-slate-100 hover:bg-emerald-50 px-3 py-2 rounded-xl transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{isTe ? 'అన్ని పంటలు' : 'All Crops'}</span>
              </button>

              <div className="flex items-center gap-3">
                <span className="text-3xl">{selectedCrop.icon || '🌾'}</span>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900">
                    {isTe ? selectedCrop.nameTe : selectedCrop.nameEn}{' '}
                    <span className="text-slate-500 font-semibold text-xs sm:text-sm">
                      ({selectedCrop.varietyName})
                    </span>
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                    <span>
                      {isTe ? 'లొకేషన్:' : 'District:'} <strong>{selectedCrop.district}</strong>
                    </span>
                    <span>•</span>
                    <span>
                      {isTe ? 'ప్రచురించిన కొనుగోలుదారులు:' : 'Active Published Buyers:'}{' '}
                      <strong className="text-emerald-800 font-bold">{activeCropBuyers.length}</strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Market Rate Pill */}
            <div className="bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200 text-xs">
              <span className="text-[10px] text-emerald-800 font-bold uppercase block">
                {isTe ? 'మార్కెట్ రేటు:' : 'Market Benchmark Rate:'}
              </span>
              <span className="text-base font-black text-slate-900">
                ₹{selectedCrop.marketRatePerQuintal?.toLocaleString()}
              </span>
              <span className="text-xs text-slate-600 font-medium ml-1">/ Quintal</span>
            </div>
          </div>

          {/* List of Active Buyers or Clean Empty State */}
          {activeCropBuyers.length === 0 ? (
            <div className="p-8 sm:p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3 shadow-xs">
              <span className="text-4xl block">{selectedCrop.icon || '🌾'}</span>
              <h4 className="text-base font-black text-slate-900">
                {isTe
                  ? `ప్రస్తుతం ${selectedCrop.nameTe} కు కొనుగోలు ఆఫర్లు లేవు`
                  : `No active buyers have published buying offers for ${selectedCrop.nameEn} yet`}
              </h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {isTe
                  ? 'కొనుగోలుదారులు ఎవరైనా కొనుగోలు ఆఫర్ పోస్ట్ చేసిన వెంటనే ఇక్కడ కనిపిస్తుంది.'
                  : 'As soon as a buyer posts a purchase requirement for this crop, it will appear here immediately.'}
              </p>
              <div className="pt-2 flex items-center justify-center">
                <button
                  onClick={() => setSelectedCropId(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{isTe ? 'వేరే పంటను ఎంచుకోండి' : 'Choose Another Crop'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeCropBuyers.map((req) => {
                const totalVal = req.offeredPricePerQuintal * req.requiredQuantityQuintals;

                return (
                  <div
                    key={req.id}
                    className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-emerald-300 hover:shadow-md transition-all space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      {/* Buyer Details */}
                      <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-100">
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                            <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>{req.buyerName}</span>
                          </div>
                          {req.buyerCompany && (
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              {req.buyerCompany}
                            </p>
                          )}
                        </div>

                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-emerald-600 shrink-0" />
                          <span>{req.procurementDistrict || req.buyerLocation}</span>
                        </span>
                      </div>

                      {/* Published Crop & Variety */}
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                          {isTe ? 'పంట & రకం' : 'Demanded Crop & Variety'}
                        </span>
                        <h4 className="font-extrabold text-sm text-slate-900">
                          {isTe ? req.cropNameTe : req.cropNameEn}{' '}
                          <span className="text-emerald-700 font-bold">({req.varietyName})</span>
                        </h4>
                      </div>

                      {/* Rate and Quantity box */}
                      <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 space-y-1">
                        <div className="flex items-baseline justify-between">
                          <span className="text-xs font-bold text-slate-600">
                            {isTe ? 'ఆఫర్ చేసిన ధర:' : 'Offered Price:'}
                          </span>
                          <span className="text-xl font-black text-slate-900">
                            ₹{req.offeredPricePerQuintal.toLocaleString()}{' '}
                            <span className="text-xs font-medium text-slate-500">/ Qtl</span>
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-slate-600 pt-1 border-t border-emerald-100">
                          <span>₹{req.offeredPricePerKg}/kg</span>
                          <span className="font-bold text-emerald-800">
                            {isTe ? 'పరిమాణం:' : 'Quantity:'} {req.requiredQuantityQuintals} Qtl
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 pt-0.5">
                          {isTe ? 'మొత్తం డీల్:' : 'Total Deal:'}{' '}
                          <strong className="text-slate-800">₹{totalVal.toLocaleString()}</strong>
                        </div>
                      </div>

                      {/* Quality specs / notes */}
                      {(req.qualitySpecsEn || req.qualitySpecsTe) && (
                        <div className="text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                          <span className="font-bold text-slate-700 block mb-0.5">
                            {isTe ? 'నాణ్యత వివరాలు:' : 'Quality & Notes:'}
                          </span>
                          <p className="italic">"{isTe ? req.qualitySpecsTe : req.qualitySpecsEn}"</p>
                        </div>
                      )}

                      {/* Buyer Phone & Direct Contact */}
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-500 font-medium">
                            {isTe ? 'కొనుగోలుదారు ఫోన్:' : 'Buyer Phone:'}
                          </span>
                          <span className="font-black text-slate-900">📞 {req.contactPhone}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <a
                            href={`tel:${req.contactPhone}`}
                            className="flex-1 py-1.5 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1 shadow-xs transition-colors"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                            <span>{isTe ? 'కాల్ చేయండి' : 'Call Buyer'}</span>
                          </a>
                          <a
                            href={`https://wa.me/91${req.contactPhone.replace(/\D/g, '')}?text=${encodeURIComponent(
                              `Hello ${req.buyerName}, I saw your purchase demand for ${req.cropNameEn} on Rythu Mitra. I have ${req.requiredQuantityQuintals} Qtl available at Rs. ${req.offeredPricePerQuintal}/Qtl.`
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="py-1.5 px-2.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-bold text-xs flex items-center justify-center gap-1 border border-emerald-300"
                            title="WhatsApp"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Proposal Action */}
                    <div className="pt-2 border-t border-slate-100">
                      <button
                        onClick={() => {
                          setProposalBuyer(req);
                          setProposalQuantity(req.requiredQuantityQuintals);
                        }}
                        className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-black text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{isTe ? 'అమ్మకం డీల్ పంపండి' : 'Send Sell Proposal'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
          MODAL: SEND PROPOSAL
         ========================================================================= */}
      {proposalBuyer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl p-5 sm:p-6 max-w-md w-full space-y-4 shadow-xl border border-slate-100">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-black text-slate-900">
                  {isTe ? 'అమ్మకం ప్రతిపాదన పంపండి' : 'Send Sell Proposal'}
                </h3>
                <p className="text-xs text-slate-500">
                  {proposalBuyer.buyerName} • 📞 {proposalBuyer.contactPhone}
                </p>
              </div>
              <button
                onClick={() => setProposalBuyer(null)}
                className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs flex justify-between">
              <span className="text-slate-600">{isTe ? 'ధర:' : 'Buying Rate:'}</span>
              <span className="font-extrabold text-emerald-950">
                ₹{proposalBuyer.offeredPricePerQuintal} / Quintal
              </span>
            </div>

            <form onSubmit={handleSubmitProposal} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  {isTe ? 'అమ్మే పరిమాణం (క్వింటాళ్ళు):' : 'Quantity (Quintals):'}
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={proposalQuantity}
                  onChange={(e) => setProposalQuantity(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  {isTe ? 'సందేశం / పికప్ వివరాలు:' : 'Message / Pickup Notes:'}
                </label>
                <input
                  type="text"
                  value={proposalNote}
                  onChange={(e) => setProposalNote(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-hidden"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setProposalBuyer(null)}
                  className="px-3 py-1.5 rounded-xl text-slate-600 hover:bg-slate-100 font-bold cursor-pointer"
                >
                  {isTe ? 'రద్దు' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-xs cursor-pointer"
                >
                  {isTe ? 'ప్రతిపాదన పంపండి' : 'Send Proposal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
