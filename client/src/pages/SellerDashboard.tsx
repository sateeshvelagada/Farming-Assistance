import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { FertilizerProduct, User } from '../types';
import { mockCrops } from '../data/mockCrops';
import { mockDiseases } from '../data/mockDiseases';
import {
  Store,
  PlusCircle,
  PackageCheck,
  PackageX,
  Trash2,
  Edit2,
  ToggleLeft,
  ToggleRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

interface SellerDashboardProps {
  currentUser: User | null;
  products: FertilizerProduct[];
  onAddProduct: (prod: Omit<FertilizerProduct, 'id'>) => void;
  onToggleAvailability: (productId: string) => void;
  onDeleteProduct: (productId: string) => void;
}

export const SellerDashboard: React.FC<SellerDashboardProps> = ({
  currentUser,
  products,
  onAddProduct,
  onToggleAvailability,
  onDeleteProduct,
}) => {
  const { t, language } = useLanguage();

  const [productName, setProductName] = useState('Beam Tricyclazole 75% WP');
  const [composition, setComposition] = useState('Tricyclazole 75% WP');
  const [category, setCategory] = useState<FertilizerProduct['category']>('fungicide');
  const [targetCropId, setTargetCropId] = useState('rice');
  const [targetDiseaseId, setTargetDiseaseId] = useState('rice_blast');
  const [price, setPrice] = useState<number>(480);
  const [unit, setUnit] = useState<FertilizerProduct['unit']>('pack');
  const [stockQty, setStockQty] = useState<number>(100);
  const [isAvailable, setIsAvailable] = useState<boolean>(true);
  const [dosage, setDosage] = useState('120g per acre mixed in 200L water.');

  const handleCropChange = (cropId: string) => {
    setTargetCropId(cropId);
    const relatedDisease = mockDiseases.find((d) => d.cropId === cropId);
    if (relatedDisease) {
      setTargetDiseaseId(relatedDisease.id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName || !price) return;

    onAddProduct({
      sellerId: currentUser?.id || 'seller_demo',
      sellerName: currentUser?.name || 'Ramesh Reddy',
      shopName: currentUser?.businessName || currentUser?.name || 'Sri Lakshmi Agri Inputs Depot',
      contactPhone: currentUser?.phone || '9848012345',
      sellerLocation: currentUser?.location || 'Guntur Market Yard Road',
      productName,
      chemicalComposition: composition,
      category,
      targetCropIds: [targetCropId],
      targetDiseaseIds: targetDiseaseId ? [targetDiseaseId] : [],
      pricePerUnit: Number(price),
      unit,
      isAvailable,
      stockQuantity: Number(stockQty),
      dosageInstructionsEn: dosage,
      dosageInstructionsTe: dosage
    });

    // Reset fields
    setProductName('');
    setComposition('');
  };

  const filteredDiseasesForCrop = mockDiseases.filter((d) => d.cropId === targetCropId);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-800 via-blue-900 to-indigo-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-700/50 text-blue-200 text-xs font-semibold">
              <span>🧪 {t('roleSeller')} {t('dashboard')}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {t('sellerDashboardTitle')}
            </h1>
            <p className="text-xs sm:text-sm text-blue-100">
              {language === 'en'
                ? 'List fertilizers, pesticides & bio-products linked directly to crop diseases.'
                : 'పంట తెగుళ్లతో ముడిపడి ఉన్న ఎరువులు, మందులను జోడించి లైవ్ స్టాక్ నిర్వహించండి.'}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 text-xs space-y-1">
            <span className="text-blue-200 block">{t('welcome')}</span>
            <span className="font-bold text-base block text-white">{currentUser?.name || 'Ramesh Reddy'}</span>
            <span className="text-blue-100 block">🏪 {currentUser?.businessName || 'Agri Inputs Depot'}</span>
          </div>
        </div>

        {/* ADD PRODUCT FORM */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <PlusCircle className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-900">
              {t('addNewProduct')}
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Product Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('productName')}
              </label>
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="e.g. Beam Tricyclazole 75% WP"
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            {/* Chemical Composition */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('composition')}
              </label>
              <input
                type="text"
                value={composition}
                onChange={(e) => setComposition(e.target.value)}
                placeholder="e.g. Tricyclazole 75% WP"
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('category')}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
              >
                <option value="fungicide">{t('fungicide')}</option>
                <option value="pesticide">{t('pesticide')}</option>
                <option value="bio_fertilizer">{t('bioFertilizer')}</option>
                <option value="micronutrient">{t('micronutrient')}</option>
                <option value="soil_booster">{t('soilBooster')}</option>
              </select>
            </div>

            {/* Target Crop */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('targetCrop')}
              </label>
              <select
                value={targetCropId}
                onChange={(e) => handleCropChange(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
              >
                {mockCrops.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.icon} {language === 'en' ? c.nameEn : c.nameTe}
                  </option>
                ))}
              </select>
            </div>

            {/* Target Disease */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('targetDisease')}
              </label>
              <select
                value={targetDiseaseId}
                onChange={(e) => setTargetDiseaseId(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
              >
                <option value="">-- All Diseases --</option>
                {filteredDiseasesForCrop.map((d) => (
                  <option key={d.id} value={d.id}>
                    {language === 'en' ? d.diseaseNameEn : d.diseaseNameTe}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Per Unit */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('pricePerUnit')}
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-sm">₹</span>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  placeholder="480"
                  className="w-full pl-8 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>
            </div>

            {/* Unit */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('unit')}
              </label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value as any)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
              >
                <option value="pack">Pack / Box</option>
                <option value="bottle">Bottle / Can</option>
                <option value="liter">Liter</option>
                <option value="kg">Kilogram (kg)</option>
              </select>
            </div>

            {/* Stock Quantity */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('stockQty')}
              </label>
              <input
                type="number"
                value={stockQty}
                onChange={(e) => setStockQty(Number(e.target.value))}
                placeholder="100"
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            {/* Initial Availability Toggle */}
            <div className="flex items-center gap-3 pt-6">
              <label className="text-xs font-bold text-slate-700">
                {t('isAvailableSwitch')}
              </label>
              <button
                type="button"
                onClick={() => setIsAvailable(!isAvailable)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
                  isAvailable
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-rose-100 text-rose-800 border border-rose-300'
                }`}
              >
                {isAvailable ? '🟢 Available' : '🔴 Unavailable'}
              </button>
            </div>

            {/* Dosage Instructions */}
            <div className="md:col-span-3">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('usageInstructions')}
              </label>
              <input
                type="text"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                placeholder="Dosage details..."
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div className="md:col-span-3 flex justify-end pt-2">
              <button
                type="submit"
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm shadow-md transition-colors flex items-center gap-2"
              >
                <PlusCircle className="w-5 h-5" />
                <span>{t('addProductBtn')}</span>
              </button>
            </div>

          </form>
        </div>

        {/* LISTED PRODUCTS TABLE */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-900">
              {t('listedProducts')}
            </h3>
            <span className="px-3 py-1 bg-blue-100 text-blue-900 text-xs font-bold rounded-full">
              {products.length} Products Listed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map((prod) => (
              <div
                key={prod.id}
                className={`p-5 rounded-2xl border transition-all space-y-4 ${
                  prod.isAvailable
                    ? 'bg-white border-blue-200 shadow-xs'
                    : 'bg-slate-100 border-slate-200 opacity-65'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-blue-700 uppercase tracking-wider block">
                      {prod.category}
                    </span>
                    <h4 className="font-bold text-slate-900 text-base">
                      {prod.productName}
                    </h4>
                    <span className="text-xs text-slate-500">
                      {prod.chemicalComposition}
                    </span>
                  </div>

                  {/* Realtime Availability Switch */}
                  <button
                    onClick={() => onToggleAvailability(prod.id)}
                    className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors ${
                      prod.isAvailable
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                        : 'bg-rose-100 text-rose-800 border-rose-300'
                    }`}
                  >
                    {prod.isAvailable ? '🟢 ' + t('inStock') : '🔴 ' + t('outOfStock')}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div>
                    <span className="text-slate-500 block">{t('price')}</span>
                    <span className="text-base font-bold text-blue-700">
                      ₹{prod.pricePerUnit}
                    </span>
                    <span className="text-[10px] text-slate-400 block">/ {prod.unit}</span>
                  </div>

                  <div>
                    <span className="text-slate-500 block">{t('stockQty')}</span>
                    <span className="text-base font-bold text-slate-900">
                      {prod.stockQuantity} Units
                    </span>
                    <span className="text-[10px] text-slate-400 block">Location: {prod.sellerLocation}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 italic">
                  Dosage: {language === 'en' ? prod.dosageInstructionsEn : prod.dosageInstructionsTe}
                </p>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-emerald-700">
                    {prod.isAvailable ? '✓ Visible to farmers' : '✕ Hidden from available listings'}
                  </span>

                  <button
                    onClick={() => onDeleteProduct(prod.id)}
                    className="text-xs text-rose-600 hover:text-rose-800 font-semibold flex items-center gap-1 p-1 hover:bg-rose-50 rounded-md transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>{t('removeProduct')}</span>
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
