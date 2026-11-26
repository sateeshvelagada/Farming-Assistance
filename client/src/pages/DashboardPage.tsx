import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  User,
  BuyerRequirement,
  FertilizerProduct,
  CropVarietyDemand,
  ActiveFarmingCrop,
  SellOfferDeal,
  FarmerCropListing,
} from '../types';
import { mockCrops } from '../data/mockCrops';
import { mockDiseases } from '../data/mockDiseases';
import { mockFarmingGuides, getFarmingGuide } from '../data/mockGuidance';
import { ProfitabilityModal } from '../components/ProfitabilityModal';
import { DashboardSidebar, DashboardNavSection } from '../components/DashboardSidebar';
import { WeatherAlertCard } from '../components/WeatherAlertCard';
import { NotificationDropdown } from '../components/NotificationDropdown';
import { HarvestYieldEstimator } from '../components/HarvestYieldEstimator';
import { SellCropFeature } from '../components/SellCropFeature';
import {
  Menu,
  Sprout,
  ShoppingBag,
  Store,
  BookOpen,
  ShieldAlert,
  MapPin,
  Search,
  PlusCircle,
  PhoneCall,
  MessageSquare,
  CheckCircle2,
  Trash2,
  TrendingUp,
  Sparkles,
  Layers,
  ArrowRight,
  ArrowLeft,
  Package,
  AlertCircle,
  AlertTriangle,
  Droplets,
  Clock,
  Calendar,
  IndianRupee,
  UserCheck,
  Send,
  SlidersHorizontal,
  ExternalLink,
  ChevronRight,
  RefreshCw,
  Award,
  CircleDot,
  Settings,
  HelpCircle,
  ShieldCheck,
} from 'lucide-react';

interface DashboardPageProps {
  currentUser: User | null;
  buyerRequirements: BuyerRequirement[];
  products: FertilizerProduct[];
  activeFarmingCrops: ActiveFarmingCrop[];
  deals: SellOfferDeal[];
  farmerCrops: FarmerCropListing[];
  onAddFarmerCrop: (crop: Omit<FarmerCropListing, 'id' | 'createdAt'>) => void;
  onUpdateFarmerCropStatus: (id: string, status: 'active' | 'sold' | 'cancelled') => void;
  onDeleteFarmerCrop: (id: string) => void;
  onSelectFarmingGuide: (cropId: string, varietyId: string) => void;
  onSelectDiseaseAssistance: (cropId: string) => void;
  onStartFarmingCrop: (cropId: string, varietyId: string) => void;
  onAdvanceFarmingStep: (id: string) => void;
  onDeleteActiveFarmingCrop: (id: string) => void;
  onAddRequirement: (req: Omit<BuyerRequirement, 'id' | 'createdAt'>) => void;
  onUpdateRequirement: (req: BuyerRequirement) => void;
  onDeleteRequirement: (id: string) => void;
  onAddProduct: (prod: Omit<FertilizerProduct, 'id'>) => void;
  onToggleProductAvailability: (productId: string) => void;
  onDeleteProduct: (productId: string) => void;
  onSendSellOffer: (offer: Omit<SellOfferDeal, 'id' | 'createdAt'>) => void;
  onUpdateDealStatus: (dealId: string, status: SellOfferDeal['status']) => void;
  onUpdateUser: (user: User) => void;
  onLogout: () => void;
}

const ALL_DISTRICTS = [
  'Visakhapatnam',
  'Guntur',
  'Krishna',
  'East Godavari',
  'West Godavari',
  'Kurnool',
  'Anantapur',
  'Prakasam',
  'Chittoor',
  'Kadapa',
  'Warangal',
  'Nizamabad',
  'Karimnagar',
  'Khammam',
  'Nalgonda',
  'Adilabad',
];

export const DashboardPage: React.FC<DashboardPageProps> = ({
  currentUser,
  buyerRequirements,
  products,
  activeFarmingCrops,
  deals,
  farmerCrops,
  onAddFarmerCrop,
  onUpdateFarmerCropStatus,
  onDeleteFarmerCrop,
  onSelectFarmingGuide,
  onSelectDiseaseAssistance,
  onStartFarmingCrop,
  onAdvanceFarmingStep,
  onDeleteActiveFarmingCrop,
  onAddRequirement,
  onUpdateRequirement,
  onDeleteRequirement,
  onAddProduct,
  onToggleProductAvailability,
  onDeleteProduct,
  onSendSellOffer,
  onUpdateDealStatus,
  onUpdateUser,
  onLogout,
}) => {
  const { t, language } = useLanguage();
  const isTe = language === 'te';

  // Navigation sidebar open state
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<DashboardNavSection>('overview');

  // Active district for recommendations and marketplace
  const [selectedDistrict, setSelectedDistrict] = useState(
    currentUser?.location || 'Visakhapatnam'
  );

  // --- UNIFIED CROP SELECTION & FARMING GUIDANCE STATE ---
  // Sub-stage: 'selection' (Step 1: observe crops & rates) or 'guidance' (Step 2: day-wise guide with photos)
  const [cropGuideSubStage, setCropGuideSubStage] = useState<'selection' | 'guidance'>('selection');
  const [cropCategoryFilter, setCropCategoryFilter] = useState<'all' | string>('all');
  const [cropSearchQuery, setCropSearchQuery] = useState('');
  const [selectedCropId, setSelectedCropId] = useState<string>('rice');
  const [selectedVarietyId, setSelectedVarietyId] = useState<string>('rice_1001');
  const [activeGuideStepIndex, setActiveGuideStepIndex] = useState<number>(0);
  const [cropTrackedToast, setCropTrackedToast] = useState<string | null>(null);
  const [comparingVarieties, setComparingVarieties] = useState<CropVarietyDemand[] | null>(null);

  const filteredCrops = mockCrops
    .filter((c) => {
      const matchCat = cropCategoryFilter === 'all' || c.category === cropCategoryFilter;
      const matchDistrict =
        c.suitableDistricts.includes(selectedDistrict) || cropSearchQuery.trim() !== '';
      return matchCat && matchDistrict;
    })
    .filter((c) =>
      language === 'en'
        ? c.nameEn.toLowerCase().includes(cropSearchQuery.toLowerCase())
        : c.nameTe.toLowerCase().includes(cropSearchQuery.toLowerCase())
    );

  const selectedCrop = mockCrops.find((c) => c.id === selectedCropId) || mockCrops[0];
  const selectedVariety =
    selectedCrop.varieties.find((v) => v.id === selectedVarietyId) ||
    selectedCrop.varieties[0];
  const currentFarmingGuide = getFarmingGuide(selectedCrop.id, selectedVariety?.id);

  // --- PUBLISH FARMER CROP FOR SALE STATE ---
  const [showPublishCropModal, setShowPublishCropModal] = useState(false);
  const [publishCropId, setPublishCropId] = useState('rice');
  const [publishVarietyName, setPublishVarietyName] = useState('BPT 5204 (Samba Mahsuri)');
  const [publishExpectedPrice, setPublishExpectedPrice] = useState<number>(2600);
  const [publishQuantity, setPublishQuantity] = useState<number>(50);
  const [publishDistrict, setPublishDistrict] = useState(currentUser?.district || selectedDistrict);
  const [publishHarvestReadiness, setPublishHarvestReadiness] = useState('Ready for immediate pickup / అందుబాటులో ఉంది');
  const [publishQualityNotes, setPublishQualityNotes] = useState('Clean dry grain, moisture tested < 14%.');
  const [publishCropSuccessToast, setPublishCropSuccessToast] = useState(false);

  // Toggle in Sell Crops: 'farmer-crops' (Farmer Published Harvests) vs 'buyer-demands' (Buyer Procurement Offers)
  const [sellMarketSubTab, setSellMarketSubTab] = useState<'farmer-crops' | 'buyer-demands'>('farmer-crops');

  const selectedPublishCrop = mockCrops.find((c) => c.id === publishCropId) || mockCrops[0];

  const handlePublishCropChange = (cropId: string) => {
    setPublishCropId(cropId);
    const cropObj = mockCrops.find((c) => c.id === cropId);
    if (cropObj && cropObj.varieties.length > 0) {
      setPublishVarietyName(cropObj.varieties[0].varietyName);
      setPublishExpectedPrice(cropObj.varieties[0].averagePricePerQuintal);
    }
  };

  const handlePublishCropSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!publishVarietyName || !publishExpectedPrice || !publishQuantity) return;

    onAddFarmerCrop({
      farmerId: currentUser?.id || `farmer_${Date.now()}`,
      farmerName: currentUser?.name || (isTe ? 'రైతు మిత్రుడు' : 'Farmer'),
      farmerPhone: currentUser?.phone || '9848011222',
      farmerLocation: publishDistrict || currentUser?.location || 'Guntur',
      cropId: selectedPublishCrop.id,
      cropNameEn: selectedPublishCrop.nameEn,
      cropNameTe: selectedPublishCrop.nameTe,
      varietyName: publishVarietyName,
      quantityQuintals: Number(publishQuantity),
      expectedPricePerQuintal: Number(publishExpectedPrice),
      expectedPricePerKg: Math.round(Number(publishExpectedPrice) / 100),
      harvestReadiness: publishHarvestReadiness,
      qualityNotes: publishQualityNotes,
      status: 'active',
    });

    setPublishCropSuccessToast(true);
    setShowPublishCropModal(false);
    setTimeout(() => setPublishCropSuccessToast(false), 6000);
  };

  // --- CROP SELLING MARKET (Farmer finds buyer offering best rate) STATE ---
  const [sellingCropFilter, setSellingCropFilter] = useState('all');
  const [sellingDistrictFilter, setSellingDistrictFilter] = useState('all');
  const [sortSellingBy, setSortSellingBy] = useState<'highest_price' | 'newest'>('highest_price');

  // Contact buyer & send offer modal state
  const [selectedBuyerReqForOffer, setSelectedBuyerReqForOffer] = useState<BuyerRequirement | null>(null);
  const [offerQuantity, setOfferQuantity] = useState<number>(100);
  const [offerMessage, setOfferMessage] = useState('');
  const [offerSubmittedDeal, setOfferSubmittedDeal] = useState<SellOfferDeal | null>(null);

  const filteredFarmerCrops = farmerCrops
    .filter((crop) => {
      const matchCrop = sellingCropFilter === 'all' || crop.cropId === sellingCropFilter;
      const matchDist =
        sellingDistrictFilter === 'all' || crop.farmerLocation === sellingDistrictFilter;
      return matchCrop && matchDist;
    })
    .sort((a, b) => {
      if (sortSellingBy === 'highest_price') {
        return b.expectedPricePerQuintal - a.expectedPricePerQuintal;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const filteredBuyerDemandsForSelling = buyerRequirements
    .filter((req) => {
      const matchCrop = sellingCropFilter === 'all' || req.cropId === sellingCropFilter;
      const matchDist =
        sellingDistrictFilter === 'all' || req.procurementDistrict === sellingDistrictFilter;
      return matchCrop && matchDist && req.status === 'active';
    })
    .sort((a, b) => {
      if (sortSellingBy === 'highest_price') {
        return b.offeredPricePerQuintal - a.offeredPricePerQuintal;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  // --- CROP PROCUREMENT (BUYING) STATE (User posts requirement) ---
  const [postCropId, setPostCropId] = useState('rice');
  const [postVarietyName, setPostVarietyName] = useState('MTU 1001 (Vijetha)');
  const [postOfferedPrice, setPostOfferedPrice] = useState<number>(2700);
  const [postQuantity, setPostQuantity] = useState<number>(500);
  const [postDistrict, setPostDistrict] = useState(selectedDistrict);
  const [postReceivingDays, setPostReceivingDays] = useState<number>(30);
  const [postQualitySpecs, setPostQualitySpecs] = useState(
    'Moisture level < 14%, clean grains without fungus or stones.'
  );
  const [reqSubmitSuccess, setReqSubmitSuccess] = useState(false);

  const selectedPostCrop = mockCrops.find((c) => c.id === postCropId) || mockCrops[0];

  const handlePostCropChange = (cropId: string) => {
    setPostCropId(cropId);
    const cropObj = mockCrops.find((c) => c.id === cropId);
    if (cropObj && cropObj.varieties.length > 0) {
      setPostVarietyName(cropObj.varieties[0].varietyName);
      setPostOfferedPrice(cropObj.varieties[0].averagePricePerQuintal);
    }
  };

  const handleRequirementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postVarietyName || !postOfferedPrice || !postQuantity) return;

    onAddRequirement({
      buyerId: currentUser?.id || `buyer_${Date.now()}`,
      buyerName: currentUser?.name || (isTe ? 'ధృవీకరించబడిన కొనుగోలుదారు' : 'Verified Buyer'),
      buyerCompany: currentUser?.name ? `${currentUser.name} (${isTe ? 'కొనుగోలుదారు' : 'Buyer'})` : 'Agri Commodity Buyer',
      contactPhone: currentUser?.phone || '9848011222',
      buyerLocation: postDistrict || currentUser?.location || 'Guntur',
      buyerAddress: currentUser?.address || `${postDistrict || currentUser?.location || 'Guntur'} Market Yard`,
      cropId: selectedPostCrop.id,
      cropNameEn: selectedPostCrop.nameEn,
      cropNameTe: selectedPostCrop.nameTe,
      varietyName: postVarietyName,
      offeredPricePerQuintal: Number(postOfferedPrice),
      offeredPricePerKg: Number(postOfferedPrice) / 100,
      requiredQuantityQuintals: Number(postQuantity),
      procurementDistrict: postDistrict || currentUser?.location || 'Guntur',
      receivingPeriodDays: Number(postReceivingDays),
      qualitySpecsEn: postQualitySpecs,
      qualitySpecsTe: postQualitySpecs,
      status: 'active',
    });

    setReqSubmitSuccess(true);
    setTimeout(() => setReqSubmitSuccess(false), 3000);
  };

  // --- FERTILIZER HUB (DISEASE ID & BUY REMEDIES) STATE ---
  const [diseaseCropId, setDiseaseCropId] = useState<string>('rice');
  const [diseaseSearch, setDiseaseSearch] = useState('');
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<string>('rice_blast');
  const [showOnlyInStockRemedies, setShowOnlyInStockRemedies] = useState<boolean>(true);

  const currentCropDiseases = mockDiseases.filter(
    (d) => d.cropId === diseaseCropId
  );
  const activeDiseaseObj =
    currentCropDiseases.find((d) => d.id === selectedDiseaseId) ||
    currentCropDiseases[0] ||
    mockDiseases[0];

  // Matched remedies in stock from sellers
  const matchedRemedyProducts = products.filter((prod) => {
    const matchesCrop = prod.targetCropIds.includes(diseaseCropId);
    const matchesDisease =
      prod.targetDiseaseIds.length === 0 ||
      prod.targetDiseaseIds.includes(activeDiseaseObj.id);
    const matchesAvailability = showOnlyInStockRemedies ? prod.isAvailable : true;
    return matchesCrop && matchesDisease && matchesAvailability;
  });

  // --- SELL FERTILIZERS (SELLER INVENTORY) STATE ---
  const [newProdName, setNewProdName] = useState('');
  const [newComposition, setNewComposition] = useState('');
  const [newCategory, setNewCategory] = useState<FertilizerProduct['category']>('fungicide');
  const [newTargetCropId, setNewTargetCropId] = useState('rice');
  const [newTargetDiseaseId, setNewTargetDiseaseId] = useState('rice_blast');
  const [newPrice, setNewPrice] = useState<number>(480);
  const [newUnit, setNewUnit] = useState<FertilizerProduct['unit']>('pack');
  const [newStockQty, setNewStockQty] = useState<number>(100);
  const [newDosage, setNewDosage] = useState(
    'Spray 2g per liter water (120g per acre) in 200L tank water.'
  );
  const [prodSubmitSuccess, setProdSubmitSuccess] = useState(false);

  const handleSellerCropChange = (cropId: string) => {
    setNewTargetCropId(cropId);
    const relDisease = mockDiseases.find((d) => d.cropId === cropId);
    if (relDisease) {
      setNewTargetDiseaseId(relDisease.id);
    }
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newPrice) return;

    onAddProduct({
      sellerId: currentUser?.id || `seller_${Date.now()}`,
      sellerName: currentUser?.name || 'Local Agri Store',
      shopName: currentUser?.businessName || currentUser?.name || 'Kisan Seva Kendra',
      contactPhone: currentUser?.phone || '9848012345',
      sellerLocation: currentUser?.location || selectedDistrict,
      productName: newProdName,
      chemicalComposition: newComposition,
      category: newCategory,
      targetCropIds: [newTargetCropId],
      targetDiseaseIds: newTargetDiseaseId ? [newTargetDiseaseId] : [],
      pricePerUnit: Number(newPrice),
      unit: newUnit,
      isAvailable: true,
      stockQuantity: Number(newStockQty),
      dosageInstructionsEn: newDosage,
      dosageInstructionsTe: newDosage,
      ordersReceivedCount: 0,
    });

    setNewProdName('');
    setNewComposition('');
    setProdSubmitSuccess(true);
    setTimeout(() => setProdSubmitSuccess(false), 3000);
  };

  // Farmer sends sell request to buyer
  const handleConfirmSendOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBuyerReqForOffer) return;

    const newDeal: SellOfferDeal = {
      id: `deal_${Date.now()}`,
      requirementId: selectedBuyerReqForOffer.id,
      buyerId: selectedBuyerReqForOffer.buyerId,
      buyerName: selectedBuyerReqForOffer.buyerName,
      buyerCompany: selectedBuyerReqForOffer.buyerCompany,
      buyerPhone: selectedBuyerReqForOffer.contactPhone,
      buyerLocation: selectedBuyerReqForOffer.buyerLocation,
      sellerId: currentUser?.id || `farmer_${Date.now()}`,
      sellerName: currentUser?.name || 'Farmer',
      sellerPhone: currentUser?.phone || '9848011222',
      sellerLocation: currentUser?.location || selectedDistrict,
      cropName:
        language === 'en'
          ? selectedBuyerReqForOffer.cropNameEn
          : selectedBuyerReqForOffer.cropNameTe,
      varietyName: selectedBuyerReqForOffer.varietyName,
      offeredPricePerQuintal: selectedBuyerReqForOffer.offeredPricePerQuintal,
      agreedQuantityQuintals: Number(offerQuantity),
      sellerMessage: offerMessage,
      status: 'request_sent',
      createdAt: new Date().toISOString().split('T')[0],
    };

    onSendSellOffer(newDeal);
    setOfferSubmittedDeal(newDeal);
    setSelectedBuyerReqForOffer(null);
  };

  // User posted requirements & products count
  const myBuyerDemands = buyerRequirements.filter(
    (r) => r.buyerId === currentUser?.id || (currentUser?.phone && r.contactPhone === currentUser.phone)
  );
  const mySellerProducts = products.filter(
    (p) => p.sellerId === currentUser?.id || (currentUser?.phone && p.contactPhone === currentUser.phone)
  );
  const myPublishedCrops = farmerCrops.filter(
    (c) => c.farmerId === currentUser?.id || (currentUser?.phone && c.farmerPhone === currentUser.phone)
  );
  const totalOrdersReceived = mySellerProducts.reduce(
    (acc, p) => acc + (p.ordersReceivedCount || 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#f6f5f2] flex flex-col">
      {/* SIDEBAR DRAWER (Triggered by 3-line hamburger menu) */}
      <DashboardSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSection={activeSection}
        onSelectSection={(sec) => setActiveSection(sec)}
        currentUser={currentUser}
        onLogout={onLogout}
        language={language}
      />

      {/* TOP CONTROL BAR (Hamburger Menu Button + Title + District) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#e4dfd3] shadow-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            {/* HAMBURGER MENU BUTTON */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-xl border border-[#e4dfd3] text-[#255946] hover:text-[#255946] hover:bg-[#eef6f0] hover:border-[#49a760] transition-all cursor-pointer flex items-center gap-1.5 shrink-0 group"
              title={isTe ? 'మెనూ' : 'Menu'}
            >
              <Menu className="w-5 h-5 text-[#255946] group-hover:text-[#255946]" />
              <span className="text-xs font-bold hidden sm:inline text-[#255946] group-hover:text-[#255946]">
                {isTe ? 'మెనూ' : 'Menu'}
              </span>
            </button>

            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs sm:text-base font-extrabold text-[#1f2c27] tracking-tight truncate max-w-[120px] xs:max-w-[200px] sm:max-w-none">
                {isTe ? 'వ్యవసాయ డాష్‌బోర్డ్' : 'Agricultural Dashboard'}
              </span>
              <span className="hidden md:inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#e3f1e7] text-[#255946] uppercase shrink-0">
                {activeSection === 'overview'
                  ? isTe ? 'సమీక్ష' : 'Overview'
                  : activeSection === 'crop-selection-guide'
                  ? isTe ? 'పంట ఎంపిక & సాగు' : 'Crop Selection & Guide'
                  : activeSection === 'crop-market-sell'
                  ? isTe ? 'పంట అమ్మకాలు' : 'Sell Crops'
                  : activeSection === 'crop-market-buy'
                  ? isTe ? 'పంట కొనుగోలు' : 'Buy Crops'
                  : activeSection === 'disease-fertilizer-hub'
                  ? isTe ? 'తెగుళ్ళ నివారణ' : 'Disease & Remedies'
                  : activeSection === 'marketplace-inventory'
                  ? isTe ? 'ఎరువుల విక్రయాలు' : 'Fertilizer Store'
                  : activeSection.replace(/-/g, ' ')}
              </span>
            </div>
          </div>

          {/* Actions: Notification Dropdown & District Quick Selector */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <NotificationDropdown
              activeCrops={activeFarmingCrops}
              buyerRequirements={buyerRequirements}
              deals={deals}
              district={selectedDistrict}
              onNavigateToGuide={(cropId, varietyId, stepIndex) => {
                setSelectedCropId(cropId);
                setSelectedVarietyId(varietyId);
                if (typeof stepIndex === 'number') {
                  setActiveGuideStepIndex(stepIndex);
                }
                setCropGuideSubStage('guidance');
                setActiveSection('crop-selection-guide');
              }}
              onNavigateToMarket={() => setActiveSection('crop-market-sell')}
            />

            <div className="flex items-center gap-1.5 bg-[#f6f5f2] px-2.5 sm:px-3 py-1.5 rounded-xl border border-[#e4dfd3] text-xs font-bold text-[#255946] max-w-[125px] sm:max-w-none">
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#49a760] shrink-0" />
              <span className="hidden sm:inline text-[#68746f] font-medium">
                {isTe ? 'ప్రాంతం:' : 'District:'}
              </span>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="bg-transparent text-[#1f2c27] font-bold outline-hidden cursor-pointer truncate max-w-[85px] sm:max-w-none text-xs"
              >
                {ALL_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6 lg:p-8 space-y-6 sm:space-y-8 overflow-x-hidden">
        {/* =========================================================================
            SECTION 1: OVERVIEW (HOME) - ACTIVE FARMING PROGRESS & MARKET SUMMARY
           ========================================================================= */}
        {activeSection === 'overview' && (
          <div className="space-y-8 animate-fadeIn">
            {/* WELCOME BANNER */}
            <div className="bg-[#1f4e3d] border-b-4 border-[#f7c35f] rounded-2xl p-6 sm:p-8 text-white shadow-md border border-[#2d6651]">
              <div className="space-y-1.5 max-w-3xl">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {isTe
                    ? `స్వాగతం, ${currentUser?.name || 'రైతు మిత్రులు'}`
                    : `Welcome, ${currentUser?.name || 'Farmer Friend'}`}
                </h1>
                <p className="text-xs sm:text-sm text-[#d5dfd9] font-normal">
                  {isTe
                    ? 'మీ పంటల సాగు పురోగతి, మార్కెట్ ధరలు మరియు కొనుగోలు-అమ్మకాలను ఇక్కడ నిర్వహించండి.'
                    : 'Track your cultivation progress, regional market rates, and trade opportunities.'}
                </p>
              </div>
            </div>

            {/* REAL-TIME WEATHER INTEGRATION & FARMING ADVISORY */}
            <WeatherAlertCard
              district={selectedDistrict}
              activeCrops={activeFarmingCrops}
              onDistrictChange={setSelectedDistrict}
            />

            {/* ACTIVE CROPS IN PROGRESS */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-[#e4dfd3] space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#e4dfd3] pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-[#e3f1e7] text-[#255946]">
                      <Sprout className="w-5 h-5" />
                    </span>
                    <h2 className="text-xl font-bold text-[#1f2c27]">
                      {isTe ? 'ప్రస్తుత సాగు పురోగతి' : 'Active Crops in Progress'}
                    </h2>
                  </div>
                  <p className="text-xs text-[#68746f] mt-1">
                    {isTe
                      ? 'ప్రారంభించిన పంటల సమయం (రోజులు) మరియు దశలవారీ పురోగతి.'
                      : 'Monitor growth days, round progress, and advance cultivation stages.'}
                  </p>
                </div>

                <button
                  onClick={() => {
                    setCropGuideSubStage('selection');
                    setActiveSection('crop-selection-guide');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#eef6f0] hover:bg-[#e3f1e7] text-[#255946] font-bold text-xs border border-[#c8decb] transition-colors cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>{isTe ? 'కొత్త పంట సాగు ప్రారంభించండి' : 'Start New Crop'}</span>
                </button>
              </div>

              {activeFarmingCrops.length === 0 ? (
                <div className="p-8 text-center bg-[#f6f5f2] rounded-2xl border border-dashed border-[#e4dfd3] space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#e3f1e7] text-[#255946] flex items-center justify-center mx-auto">
                    <Sprout className="w-6 h-6" />
                  </div>
                  <h3 className="text-sm font-bold text-[#255946]">
                    {isTe
                      ? 'ప్రస్తుతం ఏ పంట సాగు పురోగతిలో లేదు'
                      : 'No Active Crops Tracked'}
                  </h3>
                  <p className="text-xs text-[#68746f] max-w-md mx-auto">
                    {isTe
                      ? 'పంట ఎంపిక & సాగు మార్గదర్శిని నుండి ఒక పంటను ఎంచుకుని "సాగు ప్రారంభించండి" నొక్కండి.'
                      : 'Select a crop variety in the Crop Selection & Guide section to track progress.'}
                  </p>
                  <button
                    onClick={() => {
                      setCropGuideSubStage('selection');
                      setActiveSection('crop-selection-guide');
                    }}
                    className="px-4 py-2 bg-[#49a760] hover:bg-[#255946] text-white rounded-xl text-xs font-bold transition-all inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>{isTe ? 'పంటలను ఎంచుకోండి' : 'Choose a Crop to Farm'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {activeFarmingCrops.map((item) => {
                    const progressPercent = Math.min(
                      100,
                      Math.round(((item.currentStepIndex + 1) / item.totalSteps) * 100)
                    );
                    const daysPassed = Math.max(
                      1,
                      Math.floor(
                        (Date.now() - new Date(item.startedAt).getTime()) / (1000 * 60 * 60 * 24)
                      )
                    );
                    const circumference = 2 * Math.PI * 38; // Radius 38
                    const strokeDashoffset =
                      circumference - (progressPercent / 100) * circumference;

                    return (
                      <div
                        key={item.id}
                        className="p-5 rounded-2xl bg-gradient-to-br from-white to-[#f6f5f2] border border-[#c8decb] shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#e3f1e7] text-[#255946] tracking-wider">
                              {isTe ? 'సాగులో ఉంది' : 'In Cultivation'}
                            </span>
                            <h3 className="text-lg font-extrabold text-[#1f2c27] mt-1">
                              {isTe ? item.cropNameTe : item.cropNameEn}
                            </h3>
                            <p className="text-xs font-semibold text-[#255946]">
                              {item.varietyName}
                            </p>
                          </div>

                          {/* CIRCULAR / ROUND PROGRESS INDICATOR */}
                          <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                            <svg className="w-20 h-20 -rotate-90">
                              <circle
                                cx="40"
                                cy="40"
                                r="34"
                                stroke="#e4dfd3"
                                strokeWidth="7"
                                fill="transparent"
                              />
                              <circle
                                cx="40"
                                cy="40"
                                r="34"
                                stroke="#49a760"
                                strokeWidth="7"
                                strokeDasharray={2 * Math.PI * 34}
                                strokeDashoffset={
                                  2 * Math.PI * 34 -
                                  (progressPercent / 100) * 2 * Math.PI * 34
                                }
                                strokeLinecap="round"
                                fill="transparent"
                                className="transition-all duration-700 ease-out"
                              />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                              <span className="text-xs font-black text-[#1f2c27] leading-tight">
                                {progressPercent}%
                              </span>
                              <span className="text-[8px] font-bold text-[#68746f] uppercase">
                                {isTe ? 'పూర్తి' : 'Done'}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Days and Stage Progress Info */}
                        <div className="grid grid-cols-2 gap-2 bg-white p-3 rounded-xl border border-[#e4dfd3] text-xs">
                          <div>
                            <span className="text-[10px] font-bold text-[#8a948f] uppercase block">
                              {isTe ? 'గడిచిన రోజులు' : 'Current Day'}
                            </span>
                            <span className="font-extrabold text-[#1f2c27] text-sm flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-[#49a760]" />
                              Day {daysPassed} / {item.durationDays}
                            </span>
                          </div>
                          <div>
                            <span className="text-[10px] font-bold text-[#8a948f] uppercase block">
                              {isTe ? 'ప్రస్తుత దశ' : 'Farming Stage'}
                            </span>
                            <span className="font-extrabold text-[#1f2c27] text-sm">
                              Step {item.currentStepIndex + 1} of {item.totalSteps}
                            </span>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-2 pt-1 border-t border-[#e4dfd3]">
                          {/* CONTINUE DIRECT ACCESS BUTTON */}
                          <button
                            onClick={() => {
                              setSelectedCropId(item.cropId);
                              setSelectedVarietyId(item.varietyId);
                              setActiveGuideStepIndex(item.currentStepIndex || 0);
                              setCropGuideSubStage('guidance');
                              setActiveSection('crop-selection-guide');
                            }}
                            className="flex-1 py-2 px-3 rounded-xl bg-[#49a760] hover:bg-[#255946] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer"
                          >
                            <span>{isTe ? 'సాగు సమాచారం కొనసాగించండి' : 'Continue Farming'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => onAdvanceFarmingStep(item.id)}
                            title={isTe ? 'తదుపరి దశకు మార్చండి' : 'Advance to next stage'}
                            className="p-2 rounded-xl bg-[#ece9e0] hover:bg-[#e3f1e7] text-[#255946] hover:text-[#255946] transition-colors"
                          >
                            <RefreshCw className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => onDeleteActiveFarmingCrop(item.id)}
                            title={isTe ? 'సాగు రద్దు చేయండి' : 'Remove crop tracking'}
                            className="p-2 rounded-xl bg-[#ece9e0] hover:bg-rose-50 text-[#8a948f] hover:text-rose-600 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* HARVEST YIELD & REVENUE ESTIMATOR */}
            <HarvestYieldEstimator
              crops={mockCrops}
              buyerRequirements={buyerRequirements}
              selectedDistrict={selectedDistrict}
              onNavigateToMarket={(cropId) => {
                setActiveSection('crop-market-sell');
              }}
              onNavigateToGuide={(cropId, varietyId) => {
                setSelectedCropId(cropId);
                setSelectedVarietyId(varietyId);
                setCropGuideSubStage('guidance');
                setActiveSection('crop-selection-guide');
              }}
            />

            {/* SUMMARY METRICS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                onClick={() => setActiveSection('crop-market-sell')}
                className="p-5 rounded-2xl bg-white border border-[#e4dfd3] shadow-xs hover:border-[#49a760] hover:shadow-md transition-all text-left space-y-1 cursor-pointer"
              >
                <span className="text-[11px] font-bold text-[#8a948f] uppercase tracking-wider">
                  {isTe ? 'అమ్మకానికి రైతుల పంటలు' : 'Farmer Published Crops'}
                </span>
                <p className="text-2xl font-black text-[#1f2c27]">
                  {farmerCrops.length}
                </p>
                <span className="text-xs text-[#255946] font-semibold flex items-center gap-1">
                  <Sprout className="w-3.5 h-3.5" />
                  {isTe ? 'ప్రచురించిన పంటల జాబితాలు' : 'Active crops for sale'}
                </span>
              </button>

              <button
                onClick={() => setActiveSection('crop-market-buy')}
                className="p-5 rounded-2xl bg-white border border-[#e4dfd3] shadow-xs hover:border-[#49a760] hover:shadow-md transition-all text-left space-y-1 cursor-pointer"
              >
                <span className="text-[11px] font-bold text-[#8a948f] uppercase tracking-wider">
                  {isTe ? 'కొనుగోలు ఆఫర్లు' : 'Buy Demands'}
                </span>
                <p className="text-2xl font-black text-[#1f2c27]">
                  {buyerRequirements.length}
                </p>
                <span className="text-xs text-amber-700 font-semibold flex items-center gap-1">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  {isTe ? 'కొనుగోలుదారుల డిమాండ్లు' : 'Buyer procurement posts'}
                </span>
              </button>

              <button
                onClick={() => setActiveSection('marketplace-inventory')}
                className="p-5 rounded-2xl bg-white border border-[#e4dfd3] shadow-xs hover:border-[#49a760] hover:shadow-md transition-all text-left space-y-1 cursor-pointer"
              >
                <span className="text-[11px] font-bold text-[#8a948f] uppercase tracking-wider">
                  {isTe ? 'ఎరువుల ఉత్పత్తులు' : 'Listed Fertilizers'}
                </span>
                <p className="text-2xl font-black text-[#1f2c27]">
                  {products.length}
                </p>
                <span className="text-xs text-blue-700 font-semibold flex items-center gap-1">
                  <Store className="w-3.5 h-3.5" />
                  {isTe ? 'షాపుల్లో ఉన్న నిల్వలు' : 'Available in inventory'}
                </span>
              </button>

              <div className="p-5 rounded-2xl bg-white border border-[#e4dfd3] shadow-xs space-y-1">
                <span className="text-[11px] font-bold text-[#8a948f] uppercase tracking-wider">
                  {isTe ? 'పంట ఒప్పందాలు' : 'Crop Deals'}
                </span>
                <p className="text-2xl font-black text-[#1f2c27]">{deals.length}</p>
                <span className="text-xs text-purple-700 font-semibold flex items-center gap-1">
                  <IndianRupee className="w-3.5 h-3.5" />
                  {isTe ? 'చర్చల్లో ఉన్న ఒప్పందాలు' : 'Trade requests in progress'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            UNIFIED FEATURE: CROP SELECTION & FARMING GUIDANCE (STAGE 1 & STAGE 2)
           ========================================================================= */}
        {activeSection === 'crop-selection-guide' && (
          <div className="space-y-6 animate-fadeIn">
            {/* WORKFLOW HEADER & TABS */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-[#e4dfd3] space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-[#1f2c27]">
                    {isTe ? 'పంట ఎంపిక & సాగు మార్గదర్శిని' : 'Crop Selection & Farming Guide'}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#68746f] mt-1">
                    {isTe
                      ? 'మీ ప్రాంతానికి అనువైన పంటలు, ధరలను పరిశీలించి 12 దశల సాగు మార్గదర్శకాలను పొందండి.'
                      : 'Choose regional crops, check market rates, and follow step-by-step farming guides.'}
                  </p>
                </div>

                {/* Quick District Selector */}
                <div className="flex items-center gap-2 bg-[#f6f5f2] border border-[#e4dfd3] p-2 rounded-xl shrink-0">
                  <MapPin className="w-4 h-4 text-[#49a760]" />
                  <div className="text-left">
                    <span className="text-[10px] font-medium text-[#8a948f] block uppercase">
                      {isTe ? 'జిల్లా' : 'District'}
                    </span>
                    <select
                      value={selectedDistrict}
                      onChange={(e) => setSelectedDistrict(e.target.value)}
                      className="text-xs font-bold text-[#255946] bg-transparent border-none outline-hidden cursor-pointer"
                    >
                      {ALL_DISTRICTS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* TABS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-[#e4dfd3]">
                {/* Stage 1 Tab */}
                <button
                  onClick={() => setCropGuideSubStage('selection')}
                  className={`p-3.5 rounded-xl text-left transition-all border flex items-center justify-between cursor-pointer ${
                    cropGuideSubStage === 'selection'
                      ? 'bg-[#eef6f0] border-[#49a760] shadow-xs'
                      : 'bg-[#f6f5f2] border-[#e4dfd3] hover:bg-[#ece9e0] text-[#255946]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                        cropGuideSubStage === 'selection'
                          ? 'bg-[#49a760] text-white'
                          : 'bg-slate-200 text-[#255946]'
                      }`}
                    >
                      1
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#1f2c27]">
                        {isTe ? '1. పంట ఎంపిక & మార్కెట్ ధరలు' : '1. Crop Selection & Rates'}
                      </h4>
                      <span className="text-[11px] text-[#68746f]">
                        {isTe ? 'అనువైన రకాలు & ధరలు' : 'Varieties and district rates'}
                      </span>
                    </div>
                  </div>
                  {cropGuideSubStage === 'selection' && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#49a760] text-white">
                      Active
                    </span>
                  )}
                </button>

                {/* Stage 2 Tab */}
                <button
                  onClick={() => setCropGuideSubStage('guidance')}
                  className={`p-3.5 rounded-xl text-left transition-all border flex items-center justify-between cursor-pointer ${
                    cropGuideSubStage === 'guidance'
                      ? 'bg-[#eef6f0] border-[#49a760] shadow-xs'
                      : 'bg-[#f6f5f2] border-[#e4dfd3] hover:bg-[#ece9e0] text-[#255946]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                        cropGuideSubStage === 'guidance'
                          ? 'bg-[#49a760] text-white'
                          : 'bg-slate-200 text-[#255946]'
                      }`}
                    >
                      2
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#1f2c27]">
                        {isTe ? '2. సాగు మార్గదర్శిని' : '2. Farming Guidance'}
                      </h4>
                      <span className="text-[11px] text-[#68746f]">
                        {isTe ? 'దశలవారీ సాగు షెడ్యూల్' : 'Step-by-step guidance & photos'}
                      </span>
                    </div>
                  </div>
                  {cropGuideSubStage === 'guidance' && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#49a760] text-white">
                      Active
                    </span>
                  )}
                </button>
              </div>

              {/* Toast confirmation banner */}
              {cropTrackedToast && (
                <div className="p-3 bg-[#255946] text-white rounded-xl flex items-center justify-between text-xs font-bold animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#f7c35f]" />
                    <span>
                      {isTe
                        ? `✓ ${cropTrackedToast} సాగు విజయవంతంగా ప్రారంభించబడింది! ఇది మీ హోమ్ సమీక్షలో ట్రాక్ చేయబడుతోంది.`
                        : `✓ ${cropTrackedToast} farming has started! Active progress & day counters are now live on your Overview page.`}
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveSection('overview')}
                    className="px-3 py-1 bg-white text-[#255946] rounded-lg text-xs font-extrabold hover:bg-[#eef6f0] transition-colors cursor-pointer shrink-0"
                  >
                    {isTe ? 'హోమ్‌లో చూడండి →' : 'View on Overview →'}
                  </button>
                </div>
              )}
            </div>

            {/* -------------------------------------------------------------
                STAGE 1: CROP SELECTION & LIVE VARIETY RATES
               ------------------------------------------------------------- */}
            {cropGuideSubStage === 'selection' && (
              <div className="space-y-6 animate-fadeIn">
                {/* Search & Filter Bar */}
                <div className="bg-white rounded-2xl p-6 shadow-xs border border-[#e4dfd3] space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 absolute left-3.5 top-3 text-[#8a948f]" />
                      <input
                        type="text"
                        value={cropSearchQuery}
                        onChange={(e) => setCropSearchQuery(e.target.value)}
                        placeholder={isTe ? 'పంట పేరు వెతకండి (వరి, మిర్చి, పత్తి...)' : 'Search crops (Rice, Chilli, Cotton...)'}
                        className="w-full pl-9 pr-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-semibold text-[#255946] outline-hidden focus:border-[#49a760]"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={cropCategoryFilter}
                        onChange={(e) => setCropCategoryFilter(e.target.value)}
                        className="px-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-bold text-[#255946] outline-hidden cursor-pointer"
                      >
                        <option value="all">{isTe ? 'అన్ని పంట వర్గాలు' : 'All Crop Types'}</option>
                        <option value="cereals">{isTe ? 'ధాన్యాలు (Cereals)' : 'Cereals & Grains'}</option>
                        <option value="commercial">{isTe ? 'వాణిజ్య పంటలు' : 'Commercial Crops'}</option>
                        <option value="spices">{isTe ? 'మసాలా దినుసులు' : 'Spices & Chilli'}</option>
                        <option value="pulses">{isTe ? 'పప్పుధాన్యాలు' : 'Pulses'}</option>
                      </select>

                      <button
                        onClick={() => setComparingVarieties(selectedCrop.varieties)}
                        className="px-3.5 py-2 rounded-xl bg-[#49a760] hover:bg-[#255946] text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs cursor-pointer shrink-0"
                      >
                        <TrendingUp className="w-4 h-4" />
                        <span>{t('compareVarieties')}</span>
                      </button>
                    </div>
                  </div>

                  {/* Crop Selection Horizontal Tiles */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-extrabold text-[#68746f] uppercase tracking-wider block">
                      {isTe
                        ? `${selectedDistrict} ప్రాంతంలో పండించదగిన పంటలు (${filteredCrops.length})`
                        : `Crops Recommended for ${selectedDistrict} (${filteredCrops.length})`}
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                      {filteredCrops.map((c) => {
                        const isSelected = c.id === selectedCropId;
                        return (
                          <button
                            key={c.id}
                            onClick={() => {
                              setSelectedCropId(c.id);
                              setSelectedVarietyId(c.varieties[0]?.id || '');
                              setActiveGuideStepIndex(0);
                            }}
                            className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-between gap-1.5 ${
                              isSelected
                                ? 'bg-[#49a760] text-white border-emerald-600 shadow-md transform -translate-y-0.5'
                                : 'bg-white border-[#e4dfd3] text-[#255946] hover:border-[#49a760] hover:bg-[#eef6f0]'
                            }`}
                          >
                            <span className="text-3xl">{c.icon}</span>
                            <span className="text-xs font-black leading-tight">
                              {isTe ? c.nameTe : c.nameEn}
                            </span>
                            <span
                              className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                isSelected
                                  ? 'bg-[#255946]/80 text-white'
                                  : 'bg-[#ece9e0] text-[#68746f]'
                              }`}
                            >
                              {c.varieties.length} {isTe ? 'రకాలు' : 'Varieties'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Selected Crop Variety Market Rates Grid */}
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{selectedCrop.icon}</span>
                        <h3 className="text-xl font-bold text-[#1f2c27]">
                          {isTe ? `${selectedCrop.nameTe} రకాలు & ధరలు` : `${selectedCrop.nameEn} Varieties & Rates`}
                        </h3>
                      </div>
                      <p className="text-xs text-[#68746f] mt-0.5">
                        {isTe
                          ? 'అనువైన రకాన్ని ఎంచుకుని సాగు విధానాన్ని పరిశీలించండి.'
                          : 'Select a variety to view duration, market price, and farming schedule.'}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setCropGuideSubStage('guidance');
                        setActiveGuideStepIndex(0);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#e3f1e7] hover:bg-[#d5ebd9] text-[#255946] rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0"
                    >
                      <span>{isTe ? 'సాగు మార్గదర్శిని →' : 'View Farming Guide →'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Variety Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {selectedCrop.varieties.map((v) => (
                      <div
                        key={v.id}
                        className="bg-white rounded-2xl p-6 shadow-xs border border-[#e4dfd3] hover:border-[#49a760] hover:shadow-md transition-all flex flex-col justify-between space-y-5"
                      >
                        <div className="space-y-3">
                          {/* Variety Header & Demand Tag */}
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#255946] bg-[#eef6f0] px-2 py-0.5 rounded-md border border-[#dce8de]">
                                {isTe ? 'ధృవీకరించబడిన వంగడం' : 'Certified Variety'}
                              </span>
                              <h4 className="text-lg font-extrabold text-[#1f2c27] mt-1">
                                {v.varietyName}
                              </h4>
                            </div>
                            <span
                              className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase ${
                                v.demandLevel === 'high'
                                  ? 'bg-[#e3f1e7] text-[#255946]'
                                  : 'bg-blue-100 text-blue-800'
                              }`}
                            >
                              {v.demandLevel === 'high'
                                ? isTe ? 'అధిక డిమాండ్' : 'High Demand'
                                : isTe ? 'స్థిరమైన డిమాండ్' : 'Moderate'}
                            </span>
                          </div>

                          <p className="text-xs text-[#68746f] leading-relaxed font-medium">
                            {isTe ? v.descriptionTe : v.descriptionEn}
                          </p>

                          {/* Live Current Year Rates Box */}
                          <div className="bg-[#eef6f0] p-4 rounded-xl border border-[#dce8de] space-y-2">
                            <span className="text-[10px] font-extrabold text-[#255946] uppercase block tracking-wider">
                              {isTe ? 'ప్రస్తుత సంవత్సర మార్కెట్ కొనుగోలు రేటు' : 'Current Year Market Procurement Rate'}
                            </span>
                            <div className="flex items-baseline justify-between">
                              <div className="flex items-baseline gap-1">
                                <span className="text-2xl font-black text-[#1f2c27]">
                                  ₹{v.averagePricePerQuintal.toLocaleString('en-IN')}
                                </span>
                                <span className="text-xs font-extrabold text-[#68746f]">
                                  / {isTe ? 'క్వింటాలు' : 'Quintal'}
                                </span>
                              </div>
                              <span className="text-xs font-bold text-[#255946] bg-white px-2.5 py-1 rounded-lg border border-[#c8decb]">
                                ~₹{v.averagePricePerKg.toFixed(2)} / kg
                              </span>
                            </div>
                          </div>

                          {/* Agronomic Specs Grid */}
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="p-2.5 rounded-xl bg-[#f6f5f2] border border-[#e4dfd3] space-y-0.5">
                              <span className="text-[10px] font-bold text-[#8a948f] block uppercase">
                                {isTe ? 'పంట కాలవ్యవధి' : 'Duration'}
                              </span>
                              <span className="font-extrabold text-[#255946] flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-[#49a760]" />
                                {v.durationDays} {t('days')}
                              </span>
                            </div>

                            <div className="p-2.5 rounded-xl bg-[#f6f5f2] border border-[#e4dfd3] space-y-0.5">
                              <span className="text-[10px] font-bold text-[#8a948f] block uppercase">
                                {isTe ? 'మార్కెట్ డిమాండ్' : 'Market Buyers'}
                              </span>
                              <span className="font-extrabold text-[#255946] flex items-center gap-1">
                                <Award className="w-3.5 h-3.5 text-blue-600" />
                                {v.activeBuyerCount} {isTe ? 'కొనుగోలుదారులు' : 'Active Buyers'}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Variety Actions */}
                        <div className="space-y-2 pt-2 border-t border-[#e4dfd3]">
                          {/* PRIMARY STEP TRANSITION: PROCEED TO STAGE 2 */}
                          <button
                            onClick={() => {
                              setSelectedCropId(selectedCrop.id);
                              setSelectedVarietyId(v.id);
                              setActiveGuideStepIndex(0);
                              setCropGuideSubStage('guidance');
                            }}
                            className="w-full py-2.5 px-4 rounded-xl bg-[#49a760] hover:bg-[#255946] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer"
                          >
                            <BookOpen className="w-4 h-4" />
                            <span>
                              {isTe
                                ? `${v.varietyName} సాగు విధానం చూడండి (Step 2) →`
                                : `Select Variety & View Farming Guide (Step 2) →`}
                            </span>
                          </button>

                          {/* QUICK START FARMING */}
                          <button
                            onClick={() => {
                              onStartFarmingCrop(selectedCrop.id, v.id);
                              setCropTrackedToast(
                                `${isTe ? selectedCrop.nameTe : selectedCrop.nameEn} - ${v.varietyName}`
                              );
                            }}
                            className="w-full py-2 px-3 rounded-xl bg-[#ece9e0] hover:bg-[#eef6f0] text-[#255946] hover:text-[#255946] font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <Sprout className="w-3.5 h-3.5 text-[#49a760]" />
                            <span>
                              {isTe
                                ? 'ఈ రకం సాగును ప్రారంభించండి & హోమ్‌లో ట్రాక్ చేయండి'
                                : 'Start Farming & Track Progress on Overview'}
                            </span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* -------------------------------------------------------------
                STAGE 2: DAY-WISE FARMING GUIDANCE WITH 12 STEPS & PHOTOS
               ------------------------------------------------------------- */}
            {cropGuideSubStage === 'guidance' && (
              <div className="space-y-6 animate-fadeIn">
                {/* Stage 2 Active Crop Bar */}
                <div className="bg-[#1f4e3d] text-white rounded-2xl p-6 sm:p-8 shadow-md space-y-4">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setCropGuideSubStage('selection')}
                        className="p-2 rounded-xl bg-[#255946] hover:bg-[#255946] text-white transition-colors cursor-pointer shrink-0"
                        title={isTe ? 'పంట ఎంపికకు తిరిగి వెళ్లండి' : 'Back to Crop Selection'}
                      >
                        <ArrowLeft className="w-5 h-5" />
                      </button>
                      <span className="text-4xl">{selectedCrop.icon}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-[#255946] text-[#f7c35f]">
                            {isTe ? 'ఎంచుకున్న పంట' : 'Active Cultivation Guide'}
                          </span>
                          <span className="text-xs text-[#f7c35f] font-bold">
                            {currentFarmingGuide.totalDurationDays} {t('days')}
                          </span>
                        </div>
                        <h3 className="text-2xl font-extrabold mt-0.5">
                          {isTe ? selectedCrop.nameTe : selectedCrop.nameEn} — {selectedVariety.varietyName}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {/* Variety Switcher */}
                      <select
                        value={selectedVarietyId}
                        onChange={(e) => {
                          setSelectedVarietyId(e.target.value);
                          setActiveGuideStepIndex(0);
                        }}
                        className="bg-[#173a2d] text-white px-3 py-2 rounded-xl text-xs font-bold border border-[#2d6651] outline-hidden cursor-pointer"
                      >
                        {selectedCrop.varieties.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.varietyName} ({v.durationDays} Days)
                          </option>
                        ))}
                      </select>

                      {/* Start Farming This Crop Button */}
                      <button
                        onClick={() => {
                          onStartFarmingCrop(selectedCrop.id, selectedVariety.id);
                          setCropTrackedToast(
                            `${isTe ? selectedCrop.nameTe : selectedCrop.nameEn} - ${selectedVariety.varietyName}`
                          );
                        }}
                        className="px-4 py-2 bg-[#f7c35f] hover:bg-[#ebb142] text-slate-950 font-black rounded-xl text-xs transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
                      >
                        <Sprout className="w-4 h-4" />
                        <span>{isTe ? 'ఈ పంట సాగు ప్రారంభించండి' : 'Start Farming This Crop'}</span>
                      </button>

                      {/* Link to Disease Remedies */}
                      <button
                        onClick={() => {
                          onSelectDiseaseAssistance(selectedCrop.id);
                          setActiveSection('disease-fertilizer-hub');
                        }}
                        className="px-3.5 py-2 bg-[#255946] hover:bg-[#255946] text-white font-bold rounded-xl text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <ShieldAlert className="w-4 h-4 text-[#f7c35f]" />
                        <span>{isTe ? 'తెగుళ్ళు & ఎరువుల లభ్యత' : 'Disease & Fertilizer Hub'}</span>
                      </button>

                      {/* Fullscreen external view */}
                      <button
                        onClick={() => onSelectFarmingGuide(selectedCrop.id, selectedVariety.id)}
                        className="p-2 bg-[#255946] hover:bg-[#255946] text-white font-bold rounded-xl text-xs transition-colors cursor-pointer"
                        title={isTe ? 'పూర్తి స్క్రీన్ గైడ్ తెరవండి' : 'Open Full Screen Guide'}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* 4 Overview Agronomic Metric Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-[#eef6f0] border border-[#dce8de] text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-[#255946]">
                      <Calendar className="w-4 h-4 text-[#49a760]" />
                      <span>{t('totalDuration')}</span>
                    </div>
                    <span className="text-base font-extrabold text-[#1f2c27] block">
                      {currentFarmingGuide.totalDurationDays} {t('days')}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-blue-50/80 border border-blue-100 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-blue-800">
                      <Award className="w-4 h-4 text-blue-600" />
                      <span>{t('expectedYield')}</span>
                    </div>
                    <span className="text-base font-extrabold text-[#1f2c27] block">
                      {isTe
                        ? currentFarmingGuide.expectedYieldPerAcreTe
                        : currentFarmingGuide.expectedYieldPerAcreEn}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-100 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-amber-800">
                      <Sprout className="w-4 h-4 text-amber-600" />
                      <span>{t('idealSoil')}</span>
                    </div>
                    <span className="text-xs font-medium text-[#255946] block line-clamp-2">
                      {isTe ? currentFarmingGuide.idealSoilTe : currentFarmingGuide.idealSoilEn}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-purple-50/80 border border-purple-100 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-purple-800">
                      <Droplets className="w-4 h-4 text-purple-600" />
                      <span>{t('waterRequirement')}</span>
                    </div>
                    <span className="text-xs font-medium text-[#255946] block line-clamp-2">
                      {isTe
                        ? currentFarmingGuide.waterRequirementTe
                        : currentFarmingGuide.waterRequirementEn}
                    </span>
                  </div>
                </div>

                {/* 12-STEP CULTIVATION TIMELINE NAVIGATOR */}
                <div className="bg-white rounded-2xl p-6 shadow-xs border border-[#e4dfd3] space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-extrabold text-[#1f2c27]">
                        {isTe ? '12-దశల సమగ్ర సాగు షెడ్యూల్' : '12-Step Cultivation Schedule'}
                      </h3>
                      <span className="text-xs text-[#68746f]">
                        {isTe
                          ? `ప్రస్తుతం: దశ ${activeGuideStepIndex + 1} / ${currentFarmingGuide.steps.length}`
                          : `Currently viewing: Stage ${activeGuideStepIndex + 1} of ${currentFarmingGuide.steps.length}`}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        disabled={activeGuideStepIndex === 0}
                        onClick={() => setActiveGuideStepIndex((prev) => Math.max(0, prev - 1))}
                        className="px-3 py-1.5 rounded-lg border border-[#e4dfd3] text-xs font-bold text-[#255946] disabled:opacity-40 hover:bg-[#f6f5f2] transition-colors cursor-pointer"
                      >
                        {isTe ? '← మునుపటి దశ' : '← Previous'}
                      </button>
                      <button
                        disabled={activeGuideStepIndex === currentFarmingGuide.steps.length - 1}
                        onClick={() =>
                          setActiveGuideStepIndex((prev) =>
                            Math.min(currentFarmingGuide.steps.length - 1, prev + 1)
                          )
                        }
                        className="px-3 py-1.5 rounded-lg bg-[#49a760] text-white text-xs font-bold disabled:opacity-40 hover:bg-[#255946] transition-colors cursor-pointer"
                      >
                        {isTe ? 'తదుపరి దశ →' : 'Next Step →'}
                      </button>
                    </div>
                  </div>

                  {/* Horizontal Scrollable Step Pills */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
                    {currentFarmingGuide.steps.map((step, idx) => {
                      const isActive = activeGuideStepIndex === idx;
                      return (
                        <button
                          key={step.stepNumber}
                          onClick={() => setActiveGuideStepIndex(idx)}
                          className={`px-3 py-2 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
                            isActive
                              ? 'bg-[#49a760] text-white shadow-sm'
                              : 'bg-[#ece9e0] text-[#255946] hover:bg-[#e4dfd3]'
                          }`}
                        >
                          <span className="opacity-75">
                            {step.stepNumber < 10 ? `0${step.stepNumber}` : step.stepNumber}.
                          </span>
                          <span>{isTe ? step.titleTe : step.titleEn}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* ACTIVE STEP DETAILED CARD WITH FIELD PHOTO */}
                {currentFarmingGuide.steps[activeGuideStepIndex] && (
                  <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-[#e4dfd3] space-y-6">
                    {/* Step Title & Duration Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#e4dfd3] pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-[#49a760] text-white font-black text-xl flex items-center justify-center shrink-0">
                          {currentFarmingGuide.steps[activeGuideStepIndex].stepNumber < 10
                            ? `0${currentFarmingGuide.steps[activeGuideStepIndex].stepNumber}`
                            : currentFarmingGuide.steps[activeGuideStepIndex].stepNumber}
                        </div>
                        <div>
                          <h3 className="text-xl font-extrabold text-[#1f2c27]">
                            {isTe
                              ? currentFarmingGuide.steps[activeGuideStepIndex].titleTe
                              : currentFarmingGuide.steps[activeGuideStepIndex].titleEn}
                          </h3>
                          <span className="text-xs text-[#255946] font-bold flex items-center gap-1 mt-0.5">
                            <Clock className="w-3.5 h-3.5" />
                            {isTe
                              ? currentFarmingGuide.steps[activeGuideStepIndex].durationTe
                              : currentFarmingGuide.steps[activeGuideStepIndex].durationEn}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#8a948f]">
                          {isTe ? 'దశల పురోగతి:' : 'Cultivation Progress:'} {activeGuideStepIndex + 1} / {currentFarmingGuide.steps.length}
                        </span>
                      </div>
                    </div>

                    {/* Step Description */}
                    <p className="text-sm text-[#255946] leading-relaxed font-medium">
                      {isTe
                        ? currentFarmingGuide.steps[activeGuideStepIndex].descriptionTe
                        : currentFarmingGuide.steps[activeGuideStepIndex].descriptionEn}
                    </p>

                    {/* Field Visual Reference Photo for Stage */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-[#255946] uppercase tracking-wider flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-[#49a760]" />
                          <span>{isTe ? 'ఈ దశ ఫీల్డ్ దృశ్య ఫోటో (Visual Reference)' : 'Field Stage Visual Reference Photo'}</span>
                        </span>
                        <span className="text-[11px] font-bold text-[#255946] bg-[#eef6f0] px-2 py-0.5 rounded-md border border-[#c8decb]">
                          {isTe ? 'సరైన ఫీల్డ్ పరిస్థితి' : 'Recommended Field Condition'}
                        </span>
                      </div>
                      <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80 w-full border border-[#e4dfd3] bg-[#ece9e0] group shadow-xs">
                        <img
                          key={`${currentFarmingGuide.varietyId}_step_${activeGuideStepIndex}`}
                          src={
                            currentFarmingGuide.steps[activeGuideStepIndex].image ||
                            '/images/village_land_prep.jpg'
                          }
                          alt={currentFarmingGuide.steps[activeGuideStepIndex].titleEn}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.src =
                              '/images/village_land_prep.jpg';
                          }}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex items-end p-4 sm:p-5">
                          <div className="text-white">
                            <span className="text-xs font-extrabold text-[#f7c35f] block uppercase tracking-wide">
                              {isTe
                                ? `దశ ${currentFarmingGuide.steps[activeGuideStepIndex].stepNumber}: ${currentFarmingGuide.steps[activeGuideStepIndex].titleTe}`
                                : `Stage ${currentFarmingGuide.steps[activeGuideStepIndex].stepNumber}: ${currentFarmingGuide.steps[activeGuideStepIndex].titleEn}`}
                            </span>
                            <span className="text-xs font-medium text-slate-200 mt-0.5 block">
                              {isTe
                                ? `వ్యవధి: ${currentFarmingGuide.steps[activeGuideStepIndex].durationTe}`
                                : `Duration: ${currentFarmingGuide.steps[activeGuideStepIndex].durationEn}`}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* CORRECT WAY TO EXECUTE & MISTAKES TO AVOID SECTION */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Box 1: The Correct Method */}
                      <div className="p-5 rounded-2xl bg-[#eef6f0] border border-[#c8decb] space-y-2.5 shadow-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-[#49a760] text-white flex items-center justify-center shrink-0">
                            <CheckCircle2 className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#255946]">
                              {isTe ? 'సరైన పద్ధతి (Correct Way To Do)' : 'How To Do It The Correct Way'}
                            </h4>
                            <span className="text-[11px] text-[#255946] font-medium">
                              {isTe ? 'క్షేత్రస్థాయిలో పాటించవలసిన విధానం' : 'Standard Field Protocol'}
                            </span>
                          </div>
                        </div>
                        <p className="text-xs text-[#255946] leading-relaxed font-medium bg-white/80 p-3 rounded-xl border border-[#dce8de]">
                          {isTe
                            ? currentFarmingGuide.steps[activeGuideStepIndex].correctMethodTe ||
                              currentFarmingGuide.steps[activeGuideStepIndex].descriptionTe
                            : currentFarmingGuide.steps[activeGuideStepIndex].correctMethodEn ||
                              currentFarmingGuide.steps[activeGuideStepIndex].descriptionEn}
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
                              {isTe ? 'చేయకూడని తప్పులు - జాగ్రత్తలు' : 'Common Mistakes & What to Avoid'}
                            </h4>
                            <span className="text-[11px] text-amber-700 font-medium">
                              {isTe ? 'పంట నష్టాన్ని నివారించే సూచనలు' : 'Prevent yield and crop damage'}
                            </span>
                          </div>
                        </div>
                        <p className="text-xs text-[#255946] leading-relaxed font-medium bg-white/80 p-3 rounded-xl border border-amber-100">
                          {isTe
                            ? currentFarmingGuide.steps[activeGuideStepIndex].mistakesToAvoidTe ||
                              (isTe ? 'సరైన మోతాదు మరియు సమయాన్ని తప్పక పాటించండి.' : 'Follow exact timing and recommended dosage.')
                            : currentFarmingGuide.steps[activeGuideStepIndex].mistakesToAvoidEn ||
                              'Follow recommended spacing, depth, and timely schedule strictly.'}
                        </p>
                      </div>
                    </div>

                    {/* Key Practices & Checklist */}
                    <div className="space-y-3">
                      <h4 className="text-sm font-extrabold text-[#1f2c27] flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#49a760]" />
                        <span>{isTe ? 'ఈ దశలో ముఖ్యమైన వ్యవసాయ పనులు' : 'Key Field Practices & Action Items'}</span>
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {(isTe
                          ? currentFarmingGuide.steps[activeGuideStepIndex].keyPracticesTe
                          : currentFarmingGuide.steps[activeGuideStepIndex].keyPracticesEn
                        ).map((practice, pIdx) => (
                          <div
                            key={pIdx}
                            className="p-3 rounded-xl bg-[#f6f5f2] border border-[#e4dfd3] flex items-start gap-2.5 text-xs text-[#255946]"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#e3f1e7] text-[#255946] font-bold flex items-center justify-center shrink-0 mt-0.5 text-[11px]">
                              ✓
                            </span>
                            <span className="leading-relaxed font-medium">{practice}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Step Navigation Bottom Bar */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#e4dfd3]">
                      <button
                        onClick={() => setCropGuideSubStage('selection')}
                        className="w-full sm:w-auto px-4 py-2 rounded-xl border border-[#e4dfd3] text-xs font-bold text-[#255946] hover:bg-[#f6f5f2] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>{isTe ? 'మరొక పంటను ఎంచుకోండి (Stage 1)' : 'Back to Crop Selection (Stage 1)'}</span>
                      </button>

                      <div className="flex items-center gap-2 w-full sm:w-auto">
                        {activeGuideStepIndex < currentFarmingGuide.steps.length - 1 ? (
                          <button
                            onClick={() =>
                              setActiveGuideStepIndex((prev) =>
                                Math.min(currentFarmingGuide.steps.length - 1, prev + 1)
                              )
                            }
                            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#49a760] hover:bg-[#255946] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <span>
                              {isTe
                                ? `తదుపరి దశ: ${currentFarmingGuide.steps[activeGuideStepIndex + 1].titleTe} →`
                                : `Next Stage: ${currentFarmingGuide.steps[activeGuideStepIndex + 1].titleEn} →`}
                            </span>
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              onStartFarmingCrop(selectedCrop.id, selectedVariety.id);
                              setCropTrackedToast(
                                `${isTe ? selectedCrop.nameTe : selectedCrop.nameEn} - ${selectedVariety.varietyName}`
                              );
                            }}
                            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#49a760] hover:bg-[#255946] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Sprout className="w-4 h-4" />
                            <span>
                              {isTe
                                ? 'ఈ పంట సాగును ఇప్పుడే ప్రారంభించండి'
                                : 'Start Cultivating This Crop Now'}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            SECTION 4: CROP SELLING MARKET (STREAMLINED REAL BUYER MATCHING)
           ========================================================================= */}
        {activeSection === 'crop-market-sell' && (
          <SellCropFeature
            currentUser={currentUser}
            buyerRequirements={buyerRequirements}
            farmerCrops={farmerCrops}
            selectedDistrict={selectedDistrict}
            initialCropId={selectedCropId}
            onAddFarmerCrop={onAddFarmerCrop}
            onDeleteFarmerCrop={onDeleteFarmerCrop}
            onUpdateFarmerCropStatus={onUpdateFarmerCropStatus}
            onInitiateDeal={onSendSellOffer}
            onNavigateToBuySection={() => setActiveSection('crop-market-buy')}
          />
        )}

        {/* =========================================================================
            SECTION 5: CROP PROCUREMENT (BUYING) - PUBLISH BUYING REQUIREMENT
           ========================================================================= */}
        {activeSection === 'crop-market-buy' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Header */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-[#e4dfd3] space-y-4">
              <div>
                <h2 className="text-2xl font-bold text-[#1f2c27]">
                  {isTe ? 'పంట కొనుగోలు ఆఫర్ పోస్ట్ చేయండి' : 'Post Buying Requirement'}
                </h2>
                <p className="text-xs sm:text-sm text-[#68746f] mt-1">
                  {isTe
                    ? 'మీకు కావలసిన పంట, పరిమాణం మరియు క్వింటాల్ రేటును పోస్ట్ చేయండి.'
                    : 'Specify the crop, target rate per quintal, and quantity you want to purchase.'}
                </p>
              </div>

              {/* SUCCESS NOTIFICATION */}
              {reqSubmitSuccess && (
                <div className="p-4 rounded-xl bg-[#eef6f0] border border-[#c8decb] text-[#255946] flex items-center gap-2 text-xs font-bold">
                  <CheckCircle2 className="w-5 h-5 text-[#49a760]" />
                  <span>
                    {isTe
                      ? 'మీ కొనుగోలు ఆఫర్ విజయవంతంగా ప్రచురించబడింది!'
                      : 'Your buying offer has been published successfully!'}
                  </span>
                </div>
              )}

              {/* AUTO-ATTACHED ACCOUNT CONTACT DETAILS BANNER */}
              <div className="p-4 rounded-xl bg-[#f6f5f2] border border-[#e4dfd3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5 font-bold text-[#255946]">
                    <CheckCircle2 className="w-4 h-4 text-[#49a760]" />
                    <span>{isTe ? 'మీ సంప్రదింపు వివరాలు ఆటోమేటిక్‌గా జతచేయబడతాయి' : 'Account Details Auto-Attached'}</span>
                  </div>
                  <p className="text-[#68746f] text-xs">
                    {isTe
                      ? 'రైతులు మిమ్మల్ని నేరుగా సంప్రదించడానికి మీ ఖాతా వివరాలు పోస్ట్‌తో వెళ్తాయి.'
                      : 'Your registered account details will be visible to farmers so they can contact you directly.'}
                  </p>
                </div>

                <div className="flex items-center gap-3 bg-white px-3 py-2 rounded-lg border border-[#e4dfd3] text-xs shrink-0">
                  <span className="font-bold text-[#255946]">{currentUser?.name || 'Buyer'}</span>
                  <span className="text-[#255946] font-bold">📞 {currentUser?.phone || '9848011222'}</span>
                  <span className="text-[#68746f]">📍 {currentUser?.location || postDistrict}</span>
                </div>
              </div>

              {/* Publish Form */}
              <form onSubmit={handleRequirementSubmit} className="space-y-4 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-[#68746f] uppercase mb-1">
                      {isTe ? '1. పంట' : '1. Select Crop'}
                    </label>
                    <select
                      value={postCropId}
                      onChange={(e) => handlePostCropChange(e.target.value)}
                      className="w-full px-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-bold text-[#1f2c27] outline-hidden"
                    >
                      {mockCrops.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.icon} {isTe ? c.nameTe : c.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#68746f] uppercase mb-1">
                      {isTe ? '2. పంట రకం' : '2. Variety'}
                    </label>
                    <select
                      value={postVarietyName}
                      onChange={(e) => setPostVarietyName(e.target.value)}
                      className="w-full px-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-bold text-[#1f2c27] outline-hidden"
                    >
                      {selectedPostCrop.varieties.map((v) => (
                        <option key={v.id} value={v.varietyName}>
                          {v.varietyName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#68746f] uppercase mb-1">
                      {isTe ? '3. ఆఫర్ రేటు (₹/క్వింటాల్)' : '3. Offered Price (₹/Quintal)'}
                    </label>
                    <input
                      type="number"
                      required
                      value={postOfferedPrice}
                      onChange={(e) => setPostOfferedPrice(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-bold text-[#1f2c27] outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#68746f] uppercase mb-1">
                      {isTe ? '4. కావలసిన పరిమాణం (క్వింటాళ్ళు)' : '4. Required Quantity (Qtl)'}
                    </label>
                    <input
                      type="number"
                      required
                      value={postQuantity}
                      onChange={(e) => setPostQuantity(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-bold text-[#1f2c27] outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-[#68746f] uppercase mb-1">
                      {isTe ? 'సేకరణ జిల్లా' : 'Procurement District'}
                    </label>
                    <select
                      value={postDistrict}
                      onChange={(e) => setPostDistrict(e.target.value)}
                      className="w-full px-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-bold text-[#1f2c27] outline-hidden"
                    >
                      {ALL_DISTRICTS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#68746f] uppercase mb-1">
                      {isTe ? 'సేకరణ కాలపరిమితి (రోజులు)' : 'Procurement Period (Days)'}
                    </label>
                    <input
                      type="number"
                      value={postReceivingDays}
                      onChange={(e) => setPostReceivingDays(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-bold text-[#1f2c27] outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#68746f] uppercase mb-1">
                    {isTe ? 'నాణ్యత నిబంధనలు / తేమ శాతం' : 'Quality Conditions & Specifications'}
                  </label>
                  <input
                    type="text"
                    value={postQualitySpecs}
                    onChange={(e) => setPostQualitySpecs(e.target.value)}
                    placeholder="E.g. Moisture < 14%, clean grain"
                    className="w-full px-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-semibold text-[#1f2c27] outline-hidden"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#49a760] hover:bg-[#255946] text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>{isTe ? 'కొనుగోలు ఆఫర్‌ను ప్రచురించండి' : 'Publish Buying Offer'}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* MY PUBLISHED BUYING REQUIREMENTS */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-[#e4dfd3] space-y-4">
              <h3 className="text-lg font-extrabold text-[#1f2c27]">
                {isTe ? 'మీరు ప్రచురించిన కొనుగోలు ఆఫర్లు' : 'Your Active Procurement Offers'}
              </h3>

              {myBuyerDemands.length === 0 ? (
                <p className="text-xs text-[#68746f] italic">
                  {isTe
                    ? 'మీరు ఇంకా కొనుగోలు ఆఫర్లేవీ ప్రచురించలేదు. పైన ఉన్న ఫారమ్‌ను ఉపయోగించండి.'
                    : 'You have not posted any buying demands yet. Use the form above.'}
                </p>
              ) : (
                <div className="space-y-3">
                  {myBuyerDemands.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-[#f6f5f2] border border-[#e4dfd3] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-sm text-[#1f2c27]">
                            {isTe ? item.cropNameTe : item.cropNameEn} ({item.varietyName})
                          </span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#e3f1e7] text-[#255946]">
                            {item.status}
                          </span>
                        </div>
                        <p className="text-xs text-[#68746f]">
                          Rate: <strong>₹{item.offeredPricePerQuintal}/Qtl</strong> • Quantity:{' '}
                          <strong>{item.requiredQuantityQuintals} Qtl</strong> • District:{' '}
                          <strong>{item.procurementDistrict}</strong>
                        </p>
                        <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] font-semibold text-[#255946]">
                          <span className="flex items-center gap-1 text-[#255946]">
                            👤 {item.buyerName}
                          </span>
                          <span className="flex items-center gap-1 text-[#255946]">
                            📞 {item.contactPhone}
                          </span>
                          <span className="flex items-center gap-1 text-[#68746f]">
                            📍 {item.buyerLocation || item.procurementDistrict}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onDeleteRequirement(item.id)}
                          className="p-2 rounded-lg text-[#8a948f] hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete Requirement"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ALL ACTIVE MARKET PROCUREMENT DEMANDS */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-[#e4dfd3] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-[#1f2c27]">
                    {isTe ? 'మార్కెట్‌లో ఉన్న అన్ని కొనుగోలు ఆఫర్లు' : 'All Active Market Procurement Demands'}
                  </h3>
                  <p className="text-xs text-[#68746f]">
                    {isTe
                      ? 'మొత్తం రిజిస్టర్డ్ కొనుగోలుదారులు మరియు ట్రేడర్ల ద్వారా ప్రచురించబడిన డిమాండ్లు.'
                      : 'Live demands published by verified buyers across all districts.'}
                  </p>
                </div>
                <span className="px-3 py-1 bg-amber-100 text-amber-900 text-xs font-bold rounded-full">
                  {buyerRequirements.length} {isTe ? 'డిమాండ్లు' : 'Active Posts'}
                </span>
              </div>

              {buyerRequirements.length === 0 ? (
                <p className="text-xs text-[#68746f] italic py-4">
                  {isTe
                    ? 'ప్రస్తుతం మార్కెట్‌లో కొనుగోలు ఆఫర్లేవీ లేవు. పైన ఉన్న ఫారమ్‌ను ఉపయోగించి మొదటి ఆఫర్‌ను ప్రచురించండి.'
                    : 'No procurement demands listed in the market yet. Use the form above to publish the first demand!'}
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {buyerRequirements.map((item) => {
                    const isMyReq =
                      currentUser?.phone === item.contactPhone ||
                      currentUser?.id === item.buyerId;

                    return (
                      <div
                        key={item.id}
                        className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${
                          isMyReq
                            ? 'bg-amber-50/50 border-amber-300'
                            : 'bg-[#f6f5f2] border-[#e4dfd3]'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-extrabold text-sm text-[#1f2c27]">
                              {isTe ? item.cropNameTe : item.cropNameEn} ({item.varietyName})
                            </span>
                            {isMyReq && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-white">
                                {isTe ? 'మీ ఆఫర్' : 'Your Post'}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#68746f]">
                            Offered Rate: <strong className="text-[#255946]">₹{item.offeredPricePerQuintal}/Qtl</strong> • Quantity:{' '}
                            <strong>{item.requiredQuantityQuintals} Qtl</strong>
                          </p>
                          <p className="text-xs text-[#68746f]">
                            📍 {item.procurementDistrict} • Quality: "{item.qualitySpecsEn}"
                          </p>
                          <div className="pt-2 border-t border-[#e4dfd3] text-xs text-[#255946]">
                            <p className="font-bold text-[#1f2c27]">
                              🏢 {item.buyerCompany} ({item.buyerName})
                            </p>
                            <p className="font-bold text-[#255946]">
                              📞 {item.contactPhone}
                            </p>
                          </div>
                        </div>

                        {isMyReq && (
                          <div className="pt-1 flex justify-end">
                            <button
                              onClick={() => onDeleteRequirement(item.id)}
                              className="px-3 py-1 bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold text-xs rounded-lg transition-colors cursor-pointer"
                            >
                              {isTe ? 'తొలగించు' : 'Delete'}
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* =========================================================================
            SECTION 6: DISEASE ID & FERTILIZERS (PHOTO DIAGNOSIS + REMEDIES & STOCK)
           ========================================================================= */}
        {activeSection === 'disease-fertilizer-hub' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Header */}
            <div className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 shadow-xs border border-[#e4dfd3] space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#1f2c27]">
                    {isTe ? 'తెగుళ్ళ నివారణ & ఎరువులు' : 'Crop Disease & Remedies'}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#68746f] mt-1">
                    {isTe
                      ? 'ఫోటోలతో తెగుళ్ళను గుర్తించి, సరిపోయే మందులు మరియు షాపులలో లభ్యతను చూడండి.'
                      : 'Diagnose crop diseases with field photos and check in-stock remedies.'}
                  </p>
                </div>

                {/* Stock filter */}
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 bg-[#ece9e0] p-1.5 rounded-xl text-xs font-bold self-start md:self-auto">
                  <button
                    onClick={() => setShowOnlyInStockRemedies(true)}
                    className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer text-xs ${
                      showOnlyInStockRemedies
                        ? 'bg-[#49a760] text-white shadow-xs'
                        : 'text-[#68746f] hover:text-[#1f2c27]'
                    }`}
                  >
                    {isTe ? 'అందుబాటులో ఉన్నవి మాత్రమే' : 'In-Stock Only'}
                  </button>
                  <button
                    onClick={() => setShowOnlyInStockRemedies(false)}
                    className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer text-xs ${
                      !showOnlyInStockRemedies
                        ? 'bg-[#255946] text-white shadow-xs'
                        : 'text-[#68746f] hover:text-[#1f2c27]'
                    }`}
                  >
                    {isTe ? 'అన్ని ఉత్పత్తులు' : 'All Products'}
                  </button>
                </div>
              </div>

              {/* Crop Selector Tabs / Pills */}
              <div className="space-y-2 pt-2 border-t border-[#e4dfd3]">
                <label className="block text-[11px] font-bold text-[#68746f] uppercase">
                  1. {isTe ? 'పంటను ఎంచుకోండి:' : '1. Select Crop:'}
                </label>
                <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-thin">
                  {mockCrops.map((c) => {
                    const isSelected = c.id === diseaseCropId;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setDiseaseCropId(c.id);
                          const related = mockDiseases.filter((d) => d.cropId === c.id);
                          if (related.length > 0) {
                            setSelectedDiseaseId(related[0].id);
                          }
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                          isSelected
                            ? 'bg-[#255946] text-white shadow-sm ring-2 ring-[#49a760]/40'
                            : 'bg-[#ece9e0] hover:bg-[#e4dfd3] text-[#255946]'
                        }`}
                      >
                        <span className="text-base leading-none">{c.icon}</span>
                        <span>{isTe ? c.nameTe : c.nameEn}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Related Diseases for Selected Crop - Visual Cards with Relevant Field Photos */}
              <div className="space-y-2 pt-2 border-t border-[#e4dfd3]">
                <div className="flex items-center justify-between">
                  <label className="block text-[11px] font-bold text-[#68746f] uppercase">
                    2. {isTe
                      ? `${mockCrops.find((c) => c.id === diseaseCropId)?.nameTe || 'పంట'} సంబంధిత తెగుళ్ళు:`
                      : `Diseases Documented for ${mockCrops.find((c) => c.id === diseaseCropId)?.nameEn || 'Crop'}:`}
                  </label>
                  <span className="text-[11px] font-semibold text-[#8a948f]">
                    {currentCropDiseases.length} {isTe ? 'తెగుళ్ళు' : 'diseases available'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {currentCropDiseases.map((d) => {
                    const isSelected = d.id === activeDiseaseObj.id;
                    return (
                      <div
                        key={d.id}
                        onClick={() => setSelectedDiseaseId(d.id)}
                        className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                          isSelected
                            ? 'bg-[#eef6f0] border-[#49a760] ring-2 ring-[#49a760]/40 shadow-xs'
                            : 'bg-[#f6f5f2] hover:bg-white border-[#e4dfd3] hover:border-[#d3ccc0]'
                        }`}
                      >
                        <img
                          src={d.image}
                          alt={d.diseaseNameEn}
                          className="w-14 h-14 rounded-lg object-cover border border-[#e4dfd3] shrink-0"
                          onError={(e) => {
                            e.currentTarget.src =
                              'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&q=80&w=200';
                          }}
                        />
                        <div className="min-w-0 flex-1">
                          <span
                            className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-md inline-block mb-1 ${
                              d.severity === 'high'
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {d.severity} severity
                          </span>
                          <h4 className="text-xs font-bold text-[#1f2c27] leading-snug truncate">
                            {isTe ? d.diseaseNameTe : d.diseaseNameEn}
                          </h4>
                          <span className="text-[10px] text-[#68746f] font-medium block truncate">
                            {isSelected
                              ? isTe
                                ? '✓ ప్రస్తుతం ఎంచుకోబడింది'
                                : '✓ Active Diagnosis'
                              : isTe
                              ? 'వివరాలకు తాకండి'
                              : 'Tap to inspect'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* DISEASE DIAGNOSIS CARD WITH HIGH-RES FIELD PHOTO */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-[#e4dfd3] space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#e4dfd3] pb-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 border border-rose-200 tracking-wider">
                    {isTe ? 'వ్యాధి నిర్ధారణ' : 'Disease Diagnosis'}
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#1f2c27] mt-2">
                    {isTe ? activeDiseaseObj.diseaseNameTe : activeDiseaseObj.diseaseNameEn}
                  </h3>
                </div>

                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200 self-start sm:self-center">
                  Severity: {activeDiseaseObj.severity.toUpperCase()}
                </span>
              </div>

              {/* High-Resolution Field Visual Photo */}
              {activeDiseaseObj.image && (
                <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80 w-full border border-[#e4dfd3] shadow-xs">
                  <img
                    key={activeDiseaseObj.id}
                    src={activeDiseaseObj.image}
                    alt={activeDiseaseObj.diseaseNameEn}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src =
                        'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&q=80&w=600';
                    }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/85 via-slate-900/40 to-transparent p-4 text-white">
                    <span className="text-[11px] font-bold text-[#f7c35f] uppercase tracking-wider block">
                      {isTe ? 'క్షేత్రస్థాయి వ్యాధి లక్షణాల ఫోటో' : 'Field Visual Symptom Identification Photo'}
                    </span>
                    <span className="text-sm font-semibold">
                      {isTe ? activeDiseaseObj.diseaseNameTe : activeDiseaseObj.diseaseNameEn}
                    </span>
                  </div>
                </div>
              )}

              {/* Symptoms & Preventive Control Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-xl bg-[#f6f5f2] border border-[#e4dfd3] space-y-3">
                  <h4 className="text-xs font-bold text-[#1f2c27] uppercase tracking-wider flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-600" />
                    <span>{t('symptoms')}</span>
                  </h4>
                  <ul className="space-y-2 text-xs text-[#255946] font-medium">
                    {(isTe ? activeDiseaseObj.symptomsTe : activeDiseaseObj.symptomsEn).map(
                      (sym, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-rose-600 font-bold">•</span>
                          <span>{sym}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-[#eef6f0] border border-[#dce8de] space-y-3">
                  <h4 className="text-xs font-bold text-[#255946] uppercase tracking-wider flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#49a760]" />
                    <span>{t('preventiveControl')}</span>
                  </h4>
                  <ul className="space-y-2 text-xs text-[#255946] font-medium">
                    {(isTe ? activeDiseaseObj.preventionTe : activeDiseaseObj.preventionEn).map(
                      (prev, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#49a760] font-bold">•</span>
                          <span>{prev}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              {/* Causes Notice */}
              <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-[#255946]">
                <strong>{t('causes')}: </strong>
                {isTe ? activeDiseaseObj.causesTe : activeDiseaseObj.causesEn}
              </div>
            </div>

            {/* FERTILIZERS / REMEDIES AVAILABLE IN STORES FOR THIS DISEASE */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-[#e4dfd3] space-y-6">
              <div className="flex items-center justify-between border-b border-[#e4dfd3] pb-4">
                <div>
                  <h3 className="text-lg font-extrabold text-[#1f2c27]">
                    {isTe
                      ? 'ఈ తెగులుకు సిఫార్సు చేయబడిన మందులు & విక్రేతల వద్ద లభ్యత'
                      : 'Recommended Fertilizers & Stock from Registered Sellers'}
                  </h3>
                  <p className="text-xs text-[#68746f]">
                    {isTe
                      ? 'విక్రేత ప్రచురించిన మందులు మాత్రమే ఇక్కడ కొనుగోలుకు అందుబాటులో ఉంటాయి.'
                      : 'Only products published by active sellers are listed with stock status.'}
                  </p>
                </div>
              </div>

              {matchedRemedyProducts.length === 0 ? (
                <div className="p-8 text-center bg-[#f6f5f2] rounded-2xl text-xs text-[#68746f] space-y-2">
                  <Package className="w-8 h-8 text-[#8a948f] mx-auto" />
                  <p className="font-bold">
                    {isTe
                      ? 'ప్రస్తుతం ఈ తెగులుకు ఎవరూ మందులను ప్రచురించలేదు'
                      : 'No seller has currently listed remedies for this specific disease.'}
                  </p>
                  <p className="text-[11px] text-[#8a948f]">
                    {isTe
                      ? 'రైతులు కేవలం సమాచారాన్ని మాత్రమే తెలుసుకోగలరు; స్టాక్ ప్రచురిస్తేనే కొనుగోలు సాధ్యం.'
                      : 'Information is visible for guidance. Purchasing is only available when a seller publishes inventory.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {matchedRemedyProducts.map((prod) => (
                    <div
                      key={prod.id}
                      className="p-5 rounded-2xl bg-white border border-[#e4dfd3] hover:border-[#49a760] hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                              prod.isAvailable
                                ? 'bg-[#e3f1e7] text-[#255946]'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {prod.isAvailable ? '✓ In Stock' : 'Out of Stock'}
                          </span>
                          <span className="text-xs font-black text-[#1f2c27]">
                            ₹{prod.pricePerUnit} / {prod.unit}
                          </span>
                        </div>

                        <h4 className="text-base font-extrabold text-[#1f2c27] mt-2">
                          {prod.productName}
                        </h4>
                        <p className="text-xs text-[#68746f]">{prod.chemicalComposition}</p>

                        {/* Usage & Dosage instruction */}
                        <div className="mt-3 p-2.5 rounded-lg bg-[#eef6f0] border border-[#dce8de] text-[11px] text-[#255946]">
                          <span className="font-bold text-[#255946] block">
                            {isTe ? 'వాడే విధానం:' : 'Dosage & Application:'}
                          </span>
                          {isTe ? prod.dosageInstructionsTe : prod.dosageInstructionsEn}
                        </div>

                        {/* Seller Store Details */}
                        <div className="mt-3 text-xs text-[#68746f] space-y-0.5">
                          <p className="font-bold text-[#255946] flex items-center gap-1.5">
                            <Store className="w-3.5 h-3.5 text-[#49a760]" />
                            {prod.shopName}
                          </p>
                          <p className="text-[#68746f]">📍 {prod.sellerLocation}</p>
                        </div>
                      </div>

                      {/* Buy Action */}
                      <div className="pt-2 border-t border-[#e4dfd3]">
                        {prod.isAvailable ? (
                          <a
                            href={`tel:${prod.contactPhone}`}
                            className="w-full py-2.5 px-3 rounded-xl bg-[#49a760] hover:bg-[#255946] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                            <span>{isTe ? 'విక్రేతకు కాల్ చేసి కొనండి' : 'Call Seller to Buy'}</span>
                          </a>
                        ) : (
                          <div className="w-full py-2 px-3 rounded-xl bg-[#ece9e0] text-[#8a948f] font-bold text-xs text-center">
                            {isTe ? 'ప్రస్తుతం స్టాక్ లేదు (సమాచారం మాత్రమే)' : 'Out of Stock (Info Only)'}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* =========================================================================
            SECTION 7: MARKETPLACE INVENTORY (SELL FERTILIZERS & REMEDIES)
           ========================================================================= */}
        {activeSection === 'marketplace-inventory' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Header */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-[#e4dfd3] space-y-4">
              <div>
                <h2 className="text-2xl font-bold text-[#1f2c27]">
                  {isTe ? 'ఎరువుల అమ్మకాలు & ఇన్వెంటరీ' : 'Fertilizer Inventory'}
                </h2>
                <p className="text-xs sm:text-sm text-[#68746f] mt-1">
                  {isTe
                    ? 'మీ షాపులో ఉన్న ఎరువులను జాబితా చేయండి మరియు లభ్యతను నిర్వహించండి.'
                    : 'List chemical and organic farm inputs, and manage in-stock status.'}
                </p>
              </div>

              {/* SUCCESS BANNER */}
              {prodSubmitSuccess && (
                <div className="p-4 rounded-xl bg-[#eef6f0] border border-[#c8decb] text-[#255946] flex items-center gap-2 text-xs font-bold">
                  <CheckCircle2 className="w-5 h-5 text-[#49a760]" />
                  <span>
                    {isTe
                      ? 'ఉత్పత్తి విజయవంతంగా ఇన్వెంటరీలో చేర్చబడింది! రైతులు దీనిని చూడగలరు.'
                      : 'Product added successfully to inventory! It is now visible to farmers.'}
                  </span>
                </div>
              )}

              {/* Add Product Form */}
              <form onSubmit={handleProductSubmit} className="space-y-4 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-[#68746f] uppercase mb-1">
                      {isTe ? 'ఉత్పత్తి పేరు' : 'Product Name'}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. Saaf Fungicide"
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      className="w-full px-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-bold text-[#1f2c27] outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#68746f] uppercase mb-1">
                      {isTe ? 'రసాయన కూర్పు (Composition)' : 'Chemical Composition'}
                    </label>
                    <input
                      type="text"
                      placeholder="E.g. Carbendazim 12% + Mancozeb 63%"
                      value={newComposition}
                      onChange={(e) => setNewComposition(e.target.value)}
                      className="w-full px-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-semibold text-[#1f2c27] outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#68746f] uppercase mb-1">
                      {isTe ? 'వర్గం' : 'Category'}
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) =>
                        setNewCategory(e.target.value as FertilizerProduct['category'])
                      }
                      className="w-full px-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-bold text-[#1f2c27] outline-hidden"
                    >
                      <option value="fungicide">{isTe ? 'శిలీంద్ర నాశిని (Fungicide)' : 'Fungicide'}</option>
                      <option value="pesticide">{isTe ? 'పురుగుమందు (Pesticide)' : 'Pesticide'}</option>
                      <option value="bio_fertilizer">{isTe ? 'జీవ ఎరువులు (Bio)' : 'Bio-Fertilizer'}</option>
                      <option value="micronutrient">{isTe ? 'సూక్ష్మ పోషకాలు' : 'Micronutrient'}</option>
                      <option value="soil_booster">{isTe ? 'నేల సారం మందు' : 'Soil Booster'}</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-[#68746f] uppercase mb-1">
                      {isTe ? 'సంబంధిత పంట' : 'Target Crop'}
                    </label>
                    <select
                      value={newTargetCropId}
                      onChange={(e) => handleSellerCropChange(e.target.value)}
                      className="w-full px-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-bold text-[#1f2c27] outline-hidden"
                    >
                      {mockCrops.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.icon} {isTe ? c.nameTe : c.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#68746f] uppercase mb-1">
                      {isTe ? 'సంబంధిత తెగులు' : 'Target Disease'}
                    </label>
                    <select
                      value={newTargetDiseaseId}
                      onChange={(e) => setNewTargetDiseaseId(e.target.value)}
                      className="w-full px-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-bold text-[#1f2c27] outline-hidden"
                    >
                      {mockDiseases
                        .filter((d) => d.cropId === newTargetCropId)
                        .map((d) => (
                          <option key={d.id} value={d.id}>
                            {isTe ? d.diseaseNameTe : d.diseaseNameEn}
                          </option>
                        ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#68746f] uppercase mb-1">
                      {isTe ? 'యూనిట్ ధర (₹)' : 'Price per Unit (₹)'}
                    </label>
                    <input
                      type="number"
                      required
                      value={newPrice}
                      onChange={(e) => setNewPrice(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-bold text-[#1f2c27] outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#68746f] uppercase mb-1">
                      {isTe ? 'నిల్వ పరిమాణం' : 'Stock Quantity'}
                    </label>
                    <input
                      type="number"
                      value={newStockQty}
                      onChange={(e) => setNewStockQty(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-bold text-[#1f2c27] outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#68746f] uppercase mb-1">
                    {isTe ? 'వాడే మోతాదు / సూచనలు' : 'Dosage & Usage Instructions'}
                  </label>
                  <input
                    type="text"
                    value={newDosage}
                    onChange={(e) => setNewDosage(e.target.value)}
                    className="w-full px-3 py-2 bg-[#f6f5f2] border border-[#e4dfd3] rounded-xl text-xs font-semibold text-[#1f2c27] outline-hidden"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#49a760] hover:bg-[#255946] text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>{isTe ? 'ఉత్పత్తిని జాబితా చేయండి' : 'Publish Fertilizer Product'}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* MY INVENTORY LIST WITH TOGGLE STOCK */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-[#e4dfd3] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-[#1f2c27]">
                    {isTe ? 'మీరు ప్రచురించిన ఉత్పత్తుల జాబితా' : 'Your Listed Fertilizer Products'}
                  </h3>
                  <p className="text-xs text-[#68746f]">
                    {isTe ? 'మీరు జోడించిన ఎరువులు మరియు మందులు' : 'Manage stock availability and products you published'}
                  </p>
                </div>
                <span className="px-3 py-1 bg-[#e3f1e7] text-[#255946] text-xs font-bold rounded-full">
                  {mySellerProducts.length} {isTe ? 'ఉత్పత్తులు' : 'Products'}
                </span>
              </div>

              {mySellerProducts.length === 0 ? (
                <div className="p-8 text-center bg-[#f6f5f2] rounded-xl border border-dashed border-[#e4dfd3] space-y-2">
                  <Store className="w-8 h-8 text-[#8a948f] mx-auto" />
                  <p className="text-xs font-bold text-[#255946]">
                    {isTe
                      ? 'మీరు ఇంకా ఏ ఉత్పత్తులను ప్రచురించలేదు'
                      : 'You have not listed any fertilizer products yet.'}
                  </p>
                  <p className="text-[11px] text-[#68746f]">
                    {isTe
                      ? 'పై ఫారమ్‌ను ఉపయోగించి ఎరువులు లేదా రసాయనాలను జోడించండి.'
                      : 'Use the form above to add your first chemical or organic farm input.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {mySellerProducts.map((prod) => (
                    <div
                      key={prod.id}
                      className="p-4 rounded-xl bg-[#f6f5f2] border border-[#e4dfd3] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-sm text-[#1f2c27]">
                            {prod.productName}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              prod.isAvailable
                                ? 'bg-[#e3f1e7] text-[#255946]'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {prod.isAvailable ? 'In Stock' : 'Out of Stock'}
                          </span>
                        </div>
                        <p className="text-xs text-[#68746f]">
                          Price: <strong>₹{prod.pricePerUnit} / {prod.unit}</strong> • Qty:{' '}
                          <strong>{prod.stockQuantity}</strong> • Orders:{' '}
                          <strong>{prod.ordersReceivedCount || 0}</strong>
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* TOGGLE STOCK AVAILABILITY BUTTON */}
                        <button
                          onClick={() => onToggleProductAvailability(prod.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                            prod.isAvailable
                              ? 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                              : 'bg-[#eef6f0] text-[#255946] hover:bg-[#e3f1e7]'
                          }`}
                        >
                          {prod.isAvailable ? 'Mark Out of Stock' : 'Mark In Stock'}
                        </button>

                        <button
                          onClick={() => onDeleteProduct(prod.id)}
                          className="p-1.5 text-[#8a948f] hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ALL MARKETPLACE FERTILIZER PRODUCTS */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-[#e4dfd3] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-[#1f2c27]">
                    {isTe ? 'అందుబాటులో ఉన్న అన్ని ఎరువుల ఉత్పత్తులు' : 'All Agro Store Products & Fertilizers'}
                  </h3>
                  <p className="text-xs text-[#68746f]">
                    {isTe
                      ? 'రిజిస్టర్డ్ డీలర్లు మరియు విక్రేతలు జాబితా చేసిన ఉత్పత్తులు'
                      : 'All remedies and farm inputs listed across stores'}
                  </p>
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full">
                  {products.length} {isTe ? 'మొత్తం ఉత్పత్తులు' : 'Total Listed'}
                </span>
              </div>

              {products.length === 0 ? (
                <div className="p-8 text-center bg-[#f6f5f2] rounded-xl border border-dashed border-[#e4dfd3] space-y-2">
                  <Package className="w-8 h-8 text-[#8a948f] mx-auto" />
                  <p className="text-xs font-bold text-[#255946]">
                    {isTe
                      ? 'ప్రస్తుతం మార్కెట్‌లో ఎరువుల ఉత్పత్తులేవీ లేవు'
                      : 'No fertilizer products published yet.'}
                  </p>
                  <p className="text-[11px] text-[#68746f]">
                    {isTe
                      ? 'పై ఫారం ఉపయోగించి మొదటి ఉత్పత్తిని జోడించండి!'
                      : 'Publish the first farm input using the form above!'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {products.map((prod) => {
                    const isMyProd =
                      currentUser?.phone === prod.contactPhone ||
                      currentUser?.id === prod.sellerId;

                    return (
                      <div
                        key={prod.id}
                        className={`p-5 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
                          isMyProd
                            ? 'bg-[#eef6f0] border-[#49a760]'
                            : 'bg-white border-[#e4dfd3] hover:border-[#49a760] hover:shadow-xs'
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                                prod.isAvailable
                                  ? 'bg-[#e3f1e7] text-[#255946]'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {prod.isAvailable ? '✓ In Stock' : 'Out of Stock'}
                            </span>
                            {isMyProd && (
                              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#49a760] text-white">
                                {isTe ? 'మీ ఉత్పత్తి' : 'Your Listing'}
                              </span>
                            )}
                          </div>

                          <div>
                            <h4 className="font-extrabold text-[#1f2c27] text-sm">
                              {prod.productName}
                            </h4>
                            {prod.chemicalComposition && (
                              <p className="text-xs text-[#68746f]">{prod.chemicalComposition}</p>
                            )}
                          </div>

                          <div className="p-2.5 rounded-xl bg-[#f6f5f2] border border-[#e4dfd3] flex items-baseline justify-between">
                            <span className="text-xs text-[#68746f] font-medium">Rate:</span>
                            <span className="text-sm font-black text-[#1f2c27]">
                              ₹{prod.pricePerUnit} <span className="text-xs font-semibold text-[#68746f]">/ {prod.unit}</span>
                            </span>
                          </div>

                          <div className="pt-2 border-t border-[#e4dfd3] text-xs text-[#68746f] space-y-0.5">
                            <p className="font-bold text-[#255946] flex items-center gap-1.5">
                              <Store className="w-3.5 h-3.5 text-[#255946]" />
                              {prod.shopName} ({prod.sellerName})
                            </p>
                            <p className="text-[#255946] font-semibold flex items-center gap-1.5">
                              <PhoneCall className="w-3.5 h-3.5 text-[#255946]" />
                              {prod.contactPhone}
                            </p>
                            <p className="text-[#8a948f] text-[11px]">📍 {prod.sellerLocation}</p>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-[#e4dfd3]">
                          {isMyProd ? (
                            <button
                              onClick={() => onDeleteProduct(prod.id)}
                              className="w-full py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>{isTe ? 'తొలగించు' : 'Delete Product'}</span>
                            </button>
                          ) : (
                            <a
                              href={`tel:${prod.contactPhone}`}
                              className="w-full py-2 px-3 rounded-xl bg-[#49a760] hover:bg-[#255946] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs"
                            >
                              <PhoneCall className="w-3.5 h-3.5" />
                              <span>{isTe ? 'డీలర్‌కు కాల్ చేయండి' : 'Call Store Dealer'}</span>
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* =========================================================================
            SECTION 8: SETTINGS & ACCOUNT PREFERENCES
           ========================================================================= */}
        {activeSection === 'settings' && (
          <div className="space-y-6 animate-fadeIn max-w-2xl">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-[#e4dfd3] space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-[#1f2c27]">
                  {isTe ? 'ఖాతా వివరాలు & సెట్టింగ్‌లు' : 'Account & Settings'}
                </h2>
                <p className="text-xs sm:text-sm text-[#68746f] mt-1">
                  {isTe ? 'మీ ప్రొఫైల్ వివరాలు మరియు ఖాతా సమాచారం.' : 'Your profile details and platform information.'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#f6f5f2] border border-[#e4dfd3] space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#68746f]">{isTe ? 'ఖాతాదారు పేరు:' : 'Account Name:'}</span>
                  <span className="font-extrabold text-[#1f2c27]">{currentUser?.name || 'Farmer Friend'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#68746f]">{isTe ? 'నమోదైన ఫోన్:' : 'Registered Phone:'}</span>
                  <span className="font-extrabold text-[#1f2c27]">{currentUser?.phone || '9848011222'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#68746f]">{isTe ? 'ప్రాంతీయ జిల్లా:' : 'Selected District:'}</span>
                  <span className="font-extrabold text-[#1f2c27]">{selectedDistrict}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#e4dfd3] flex items-center justify-between">
                <button
                  onClick={onLogout}
                  className="px-4 py-2 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 font-bold text-xs transition-colors"
                >
                  {isTe ? 'ఖాతా నుండి లాగౌట్ అవ్వండి' : 'Sign Out of Account'}
                </button>

                <button
                  onClick={() => setActiveSection('overview')}
                  className="px-4 py-2 rounded-xl bg-[#49a760] text-white hover:bg-[#255946] font-bold text-xs transition-colors"
                >
                  {isTe ? 'డాష్‌బోర్డ్ హోమ్‌కు వెళ్ళండి' : 'Back to Dashboard'}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* PROFITABILITY COMPARISON MODAL */}
      {comparingVarieties && (
        <ProfitabilityModal
          varieties={comparingVarieties}
          cropName={language === 'en' ? selectedCrop.nameEn : selectedCrop.nameTe}
          onClose={() => setComparingVarieties(null)}
        />
      )}
    </div>
  );
};
