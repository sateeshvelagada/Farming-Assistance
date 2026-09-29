import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { BuyerRequirement, User } from '../types';
import { mockCrops } from '../data/mockCrops';
import {
  ShoppingBag,
  PlusCircle,
  CheckCircle,
  Edit,
  Trash2,
  ToggleLeft,
  ToggleRight,
  IndianRupee,
  MapPin,
  Building,
  Sparkles
} from 'lucide-react';

interface BuyerDashboardProps {
  currentUser: User | null;
  requirements: BuyerRequirement[];
  onAddRequirement: (req: Omit<BuyerRequirement, 'id' | 'createdAt'>) => void;
  onUpdateRequirement: (req: BuyerRequirement) => void;
  onDeleteRequirement: (id: string) => void;
}

const DISTRICTS = [
  'Guntur', 'Krishna', 'East Godavari', 'West Godavari', 'Kurnool',
  'Anantapur', 'Prakasam', 'Chittoor', 'Kadapa', 'Visakhapatnam',
  'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam', 'Nalgonda', 'Adilabad'
];

export const BuyerDashboard: React.FC<BuyerDashboardProps> = ({
  currentUser,
  requirements,
  onAddRequirement,
  onUpdateRequirement,
  onDeleteRequirement,
}) => {
  const { t, language } = useLanguage();

  const [selectedCropId, setSelectedCropId] = useState('rice');
  const [varietyName, setVarietyName] = useState('MTU 1001 (Vijetha)');
  const [offeredPrice, setOfferedPrice] = useState<number>(2700);
  const [quantity, setQuantity] = useState<number>(1000);
  const [district, setDistrict] = useState('Guntur');
  const [qualitySpecs, setQualitySpecs] = useState(
    'Moisture level < 14%, clean grain without discoloration.'
  );

  const selectedCrop = mockCrops.find((c) => c.id === selectedCropId) || mockCrops[0];

  const handleCropChange = (cropId: string) => {
    setSelectedCropId(cropId);
    const cropObj = mockCrops.find((c) => c.id === cropId);
    if (cropObj && cropObj.varieties.length > 0) {
      setVarietyName(cropObj.varieties[0].varietyName);
      setOfferedPrice(cropObj.varieties[0].averagePricePerQuintal);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!varietyName || !offeredPrice || !quantity) return;

    onAddRequirement({
      buyerId: currentUser?.id || 'buyer_demo',
      buyerName: currentUser?.name || 'Koteswara Rao',
      buyerCompany: currentUser?.businessName || currentUser?.name || 'Sri Venkateswara Rice Mill',
      contactPhone: currentUser?.phone || '9849112233',
      buyerLocation: district,
      cropId: selectedCrop.id,
      cropNameEn: selectedCrop.nameEn,
      cropNameTe: selectedCrop.nameTe,
      varietyName,
      offeredPricePerQuintal: Number(offeredPrice),
      offeredPricePerKg: Number(offeredPrice) / 100,
      requiredQuantityQuintals: Number(quantity),
      procurementDistrict: district,
      qualitySpecsEn: qualitySpecs,
      qualitySpecsTe: qualitySpecs,
      status: 'active'
    });

    // Reset form defaults
    setQuantity(500);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* HEADER */}
        <div className="bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-600/50 text-amber-100 text-xs font-semibold">
              <span>🛒 {t('roleBuyer')} {t('dashboard')}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {t('buyerDashboardTitle')}
            </h1>
            <p className="text-xs sm:text-sm text-amber-100">
              {language === 'en'
                ? 'Publish your crop procurement requirements & prices for farmers to discover.'
                : 'మీకు కావలసిన పంట రకాలు మరియు ఆఫర్ ధరను ప్రచురించి రైతులతో అనుసంధానం పొందండి.'}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 text-xs space-y-1">
            <span className="text-amber-200 block">{t('welcome')}</span>
            <span className="font-bold text-base block text-white">{currentUser?.name || 'Koteswara Rao'}</span>
            <span className="text-amber-100 block">🏢 {currentUser?.businessName || 'Rice Mill & Traders'}</span>
          </div>
        </div>

        {/* CREATE REQUIREMENT FORM */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <PlusCircle className="w-6 h-6 text-amber-600" />
            <h2 className="text-xl font-bold text-slate-900">
              {t('postNewRequirement')}
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Select Crop */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('selectCrop')}
              </label>
              <select
                value={selectedCropId}
                onChange={(e) => handleCropChange(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-amber-500 outline-hidden cursor-pointer"
              >
                {mockCrops.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.icon} {language === 'en' ? c.nameEn : c.nameTe}
                  </option>
                ))}
              </select>
            </div>

            {/* Select Crop Variety */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('varietyName')}
              </label>
              <select
                value={varietyName}
                onChange={(e) => setVarietyName(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-amber-500 outline-hidden cursor-pointer"
              >
                {selectedCrop.varieties.map((v) => (
                  <option key={v.id} value={v.varietyName}>
                    {v.varietyName}
                  </option>
                ))}
              </select>
            </div>

            {/* Offered Price Per Quintal */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('offeredPricePerQuintal')}
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-sm">₹</span>
                <input
                  type="number"
                  value={offeredPrice}
                  onChange={(e) => setOfferedPrice(Number(e.target.value))}
                  placeholder="2700"
                  className="w-full pl-8 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-amber-500 outline-hidden"
                />
              </div>
            </div>

            {/* Required Quantity Quintals */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('requiredQuantity')}
              </label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                placeholder="1000"
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-amber-500 outline-hidden"
              />
            </div>

            {/* Target Procurement District */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('procurementLocation')}
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-amber-500 outline-hidden cursor-pointer"
              >
                {DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    📍 {d} District
                  </option>
                ))}
              </select>
            </div>

            {/* Quality Specs */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('qualitySpecifications')}
              </label>
              <input
                type="text"
                value={qualitySpecs}
                onChange={(e) => setQualitySpecs(e.target.value)}
                placeholder="Moisture < 14%"
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-amber-500 outline-hidden"
              />
            </div>

            <div className="md:col-span-3 flex justify-end pt-2">
              <button
                type="submit"
                className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-sm shadow-md transition-colors flex items-center gap-2"
              >
                <PlusCircle className="w-5 h-5" />
                <span>{t('createRequirementBtn')}</span>
              </button>
            </div>

          </form>
        </div>

        {/* ACTIVE REQUIREMENTS TABLE / CARDS */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-900">
              {t('activeRequirements')}
            </h3>
            <span className="px-3 py-1 bg-amber-100 text-amber-900 text-xs font-bold rounded-full">
              {requirements.length} Requirements Posted
            </span>
          </div>

          {requirements.length === 0 ? (
            <div className="p-8 text-center text-slate-500 bg-slate-50 rounded-xl text-sm">
              {t('noRequirementsYet')}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {requirements.map((req) => (
                <div
                  key={req.id}
                  className={`p-5 rounded-2xl border transition-all space-y-4 ${
                    req.status === 'active'
                      ? 'bg-amber-50/40 border-amber-200'
                      : 'bg-slate-100 border-slate-200 opacity-65'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block">
                        {req.cropNameEn}
                      </span>
                      <h4 className="font-bold text-slate-900 text-base">
                        {req.varietyName}
                      </h4>
                    </div>

                    <button
                      onClick={() =>
                        onUpdateRequirement({
                          ...req,
                          status: req.status === 'active' ? 'paused' : 'active'
                        })
                      }
                      className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors ${
                        req.status === 'active'
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : 'bg-slate-200 text-slate-700 border-slate-300'
                      }`}
                    >
                      {req.status === 'active' ? '🟢 Active' : '⚪ Paused'}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs bg-white p-3 rounded-xl border border-amber-100">
                    <div>
                      <span className="text-slate-500 block">{t('offeredPrice')}</span>
                      <span className="text-lg font-bold text-amber-700">
                        ₹{req.offeredPricePerQuintal}
                      </span>
                      <span className="text-[10px] text-slate-400 block">/ Quintal</span>
                    </div>

                    <div>
                      <span className="text-slate-500 block">{t('requiredQuantity')}</span>
                      <span className="text-lg font-bold text-slate-900">
                        {req.requiredQuantityQuintals} Qtl
                      </span>
                      <span className="text-[10px] text-slate-400 block">Procurement: {req.procurementDistrict}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 italic">
                    Specs: {language === 'en' ? req.qualitySpecsEn : req.qualitySpecsTe}
                  </p>

                  <div className="pt-2 border-t border-amber-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">
                      Posted on: {req.createdAt}
                    </span>

                    <button
                      onClick={() => onDeleteRequirement(req.id)}
                      className="text-xs text-rose-600 hover:text-rose-800 font-semibold flex items-center gap-1 p-1 hover:bg-rose-50 rounded-md transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>{t('deleteRequirement')}</span>
                    </button>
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
