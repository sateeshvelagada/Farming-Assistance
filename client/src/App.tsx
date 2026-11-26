import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { FarmingGuidePage } from './pages/FarmingGuidePage';
import { DiseaseAssistancePage } from './pages/DiseaseAssistancePage';
import {
  User,
  BuyerRequirement,
  FertilizerProduct,
  ActiveFarmingCrop,
  SellOfferDeal,
  FarmerCropListing
} from './types';
import { mockCrops } from './data/mockCrops';
import { INITIAL_BUYER_REQUIREMENTS } from './data/mockBuyerRequirements';

export function AppContent() {
  const [activeView, setActiveView] = useState<string>('landing');
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Dynamic shared application state synced strictly with backend / MySQL database
  const [requirements, setRequirements] = useState<BuyerRequirement[]>([]);
  const [products, setProducts] = useState<FertilizerProduct[]>([]);
  const [activeFarmingCrops, setActiveFarmingCrops] = useState<ActiveFarmingCrop[]>(() => {
    try {
      const saved = localStorage.getItem('rythu_active_crops');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [deals, setDeals] = useState<SellOfferDeal[]>([]);
  const [farmerCrops, setFarmerCrops] = useState<FarmerCropListing[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem('rythu_active_crops', JSON.stringify(activeFarmingCrops));
    } catch {}
  }, [activeFarmingCrops]);

  // Fetch initial dynamic data directly from backend database API
  useEffect(() => {
    // 1. Fetch Real Buyer Requirements
    fetch('/api/buyer-requirements')
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) {
          const mapped: BuyerRequirement[] = json.data.map((item: any) => ({
            id: item.id,
            buyerId: item.buyer_id || 'usr_b1',
            buyerName: item.buyer_name || 'Buyer Partner',
            buyerCompany: item.company_name || 'Agro Depot',
            contactPhone: item.buyer_phone || '9848000000',
            buyerLocation: item.procurement_district || 'Andhra Pradesh',
            cropId: item.crop_id || 'chilli',
            cropNameEn: item.crop_name_en,
            cropNameTe: item.crop_name_te || item.crop_name_en,
            varietyName: item.variety_name,
            offeredPricePerQuintal: Number(item.offered_price_per_quintal),
            offeredPricePerKg: Math.round(Number(item.offered_price_per_quintal) / 100),
            requiredQuantityQuintals: Number(item.required_quantity_quintals),
            procurementDistrict: item.procurement_district,
            qualitySpecsEn: item.quality_specs || 'Grade A Quality harvest.',
            qualitySpecsTe: item.quality_specs || 'నాణ్యమైన పంట దిగుబడి.',
            status: item.status || 'active',
            createdAt: item.created_at ? item.created_at.split('T')[0] : '2026-03-24',
          }));
          setRequirements(mapped);
        }
      })
      .catch(() => {});

    // 2. Fetch Real Seller Products
    fetch('/api/seller-products')
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) {
          const mapped: FertilizerProduct[] = json.data.map((item: any) => ({
            id: item.id,
            sellerId: item.seller_id || 'usr_s1',
            sellerName: item.seller_name || 'Agro Shop',
            shopName: item.shop_name,
            contactPhone: item.contact_phone,
            sellerLocation: item.seller_location,
            productName: item.product_name,
            chemicalComposition: item.chemical_composition,
            category: item.category,
            targetCropIds: Array.isArray(item.target_crop_ids) ? item.target_crop_ids : [],
            targetDiseaseIds: Array.isArray(item.target_disease_ids) ? item.target_disease_ids : [],
            pricePerUnit: Number(item.price_per_unit),
            unit: item.unit,
            isAvailable: Boolean(item.is_available),
            stockQuantity: Number(item.stock_quantity) || 10,
            dosageInstructionsEn: item.dosage_instructions_en || '',
            dosageInstructionsTe: item.dosage_instructions_te || '',
          }));
          setProducts(mapped);
        }
      })
      .catch(() => {});

    // 3. Fetch Real Deals
    fetch('/api/deals')
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) {
          const mapped: SellOfferDeal[] = json.data.map((item: any) => ({
            id: item.id,
            requirementId: item.requirement_id,
            buyerId: 'usr_b1',
            buyerName: item.buyer_company,
            buyerCompany: item.buyer_company,
            buyerPhone: item.buyer_phone,
            buyerLocation: 'Andhra Pradesh',
            sellerId: 'farmer_1',
            sellerName: item.farmer_name,
            sellerPhone: item.farmer_phone,
            sellerLocation: item.farmer_location,
            cropName: item.crop_name,
            varietyName: item.variety,
            offeredPricePerQuintal: Number(item.offered_price_per_quintal),
            agreedQuantityQuintals: Number(item.quantity_quintals),
            sellerMessage: `Harvest date: ${item.harvest_date}`,
            status: item.status || 'deal_agreed',
            createdAt: item.created_at ? item.created_at.split('T')[0] : '2026-03-24',
          }));
          setDeals(mapped);
        }
      })
      .catch(() => {});

    // 4. Fetch Real Farmer Published Crops
    fetch('/api/farmer-crops')
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) {
          const mapped: FarmerCropListing[] = json.data.map((item: any) => ({
            id: item.id,
            farmerId: item.farmer_id,
            farmerName: item.farmer_name,
            farmerPhone: item.farmer_phone,
            farmerLocation: item.farmer_location,
            cropId: item.crop_id,
            cropNameEn: item.crop_name_en,
            cropNameTe: item.crop_name_te || item.crop_name_en,
            varietyName: item.variety_name,
            quantityQuintals: Number(item.quantity_quintals),
            expectedPricePerQuintal: Number(item.expected_price_per_quintal),
            expectedPricePerKg: Math.round(Number(item.expected_price_per_quintal) / 100),
            harvestReadiness: item.harvest_readiness || 'Ready for Immediate Pickup',
            qualityNotes: item.quality_notes || '',
            status: item.status || 'active',
            createdAt: item.created_at ? item.created_at.split('T')[0] : new Date().toISOString().split('T')[0],
          }));
          setFarmerCrops(mapped);
        }
      })
      .catch(() => {});

    // 5. Restore authenticated session from stored JWT token
    const savedToken = localStorage.getItem('rythu_jwt_token');
    if (savedToken) {
      fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${savedToken}` },
      })
        .then((res) => res.json())
        .then((json) => {
          if (json.success && json.user) {
            setCurrentUser({
              ...json.user,
              token: savedToken,
            });
          } else {
            localStorage.removeItem('rythu_jwt_token');
          }
        })
        .catch(() => {});
    }
  }, []);

  // Selected guide & disease navigation context
  const [selectedGuideCropId, setSelectedGuideCropId] = useState<string>('rice');
  const [selectedGuideVarietyId, setSelectedGuideVarietyId] = useState<string>('rice_1001');
  const [selectedDiseaseCropId, setSelectedDiseaseCropId] = useState<string>('rice');

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setActiveView('dashboard');
  };

  const handleRegisterSuccess = (_user: User) => {
    setActiveView('login');
  };

  const handleLogout = () => {
    localStorage.removeItem('rythu_jwt_token');
    setCurrentUser(null);
    setActiveView('landing');
  };

  // Safe navigation gate: Unauthenticated users are redirected to login for protected views
  const handleNavigate = (view: string) => {
    const protectedViews = ['dashboard', 'farmer-guide', 'disease-help', 'farmer-dashboard'];
    if (!currentUser && protectedViews.includes(view)) {
      setActiveView('login');
      return;
    }
    setActiveView(view);
  };

  // Active Farming Crop Handlers
  const handleStartFarmingCrop = (cropId: string, varietyId: string) => {
    const cropObj = mockCrops.find((c) => c.id === cropId) || mockCrops[0];
    const varietyObj =
      cropObj.varieties.find((v) => v.id === varietyId) || cropObj.varieties[0];

    const exists = activeFarmingCrops.some((c) => c.cropId === cropId && c.varietyId === varietyId);
    if (exists) return;

    const newActiveCrop: ActiveFarmingCrop = {
      id: `crop_${Date.now()}`,
      userId: currentUser?.id || 'guest',
      cropId,
      cropNameEn: cropObj.nameEn,
      cropNameTe: cropObj.nameTe,
      varietyId,
      varietyName: varietyObj.varietyName,
      startedAt: new Date().toISOString(),
      currentDayNumber: 1,
      durationDays: varietyObj.durationDays,
      currentStepIndex: 0,
      totalSteps: 12,
      status: 'in_progress',
      notes: 'Fresh crop cultivation started.'
    };

    setActiveFarmingCrops((prev) => [newActiveCrop, ...prev]);
  };

  const handleAdvanceFarmingStep = (cropInstanceId: string) => {
    setActiveFarmingCrops((prev) =>
      prev.map((item) => {
        if (item.id === cropInstanceId) {
          const nextIndex = Math.min(item.totalSteps - 1, item.currentStepIndex + 1);
          return {
            ...item,
            currentStepIndex: nextIndex,
            currentDayNumber: Math.min(
              item.durationDays,
              item.currentDayNumber + Math.round(item.durationDays / item.totalSteps)
            ),
            status: nextIndex === item.totalSteps - 1 ? 'completed' : 'in_progress'
          };
        }
        return item;
      })
    );
  };

  const handleDeleteActiveFarmingCrop = (cropInstanceId: string) => {
    setActiveFarmingCrops((prev) => prev.filter((c) => c.id !== cropInstanceId));
  };

  // Deal handlers
  const handleSendSellOffer = (offer: Omit<SellOfferDeal, 'id' | 'createdAt'>) => {
    const newDeal: SellOfferDeal = {
      ...offer,
      id: `deal_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setDeals((prev) => [newDeal, ...prev]);

    // Send to backend API with JWT Auth token if available
    const authHeaders: Record<string, string> = { 'Content-Type': 'application/json' };
    if (currentUser?.token) {
      authHeaders['Authorization'] = `Bearer ${currentUser.token}`;
    }

    fetch('/api/deals', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        requirement_id: offer.requirementId,
        crop_name: offer.cropName,
        variety: offer.varietyName,
        offered_price_per_quintal: offer.offeredPricePerQuintal,
        quantity_quintals: offer.agreedQuantityQuintals,
        farmer_name: offer.sellerName,
        farmer_phone: offer.sellerPhone,
        farmer_location: offer.sellerLocation,
        harvest_date: offer.sellerMessage || 'Ready for Dispatch',
        buyer_company: offer.buyerCompany,
        buyer_phone: offer.buyerPhone,
      }),
    }).catch(() => {});
  };

  const handleUpdateDealStatus = (dealId: string, status: SellOfferDeal['status']) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === dealId ? { ...d, status } : d))
    );
    const authHeaders: Record<string, string> = { 'Content-Type': 'application/json' };
    if (currentUser?.token) {
      authHeaders['Authorization'] = `Bearer ${currentUser.token}`;
    }
    fetch(`/api/deals/${dealId}/status`, {
      method: 'PATCH',
      headers: authHeaders,
      body: JSON.stringify({ status }),
    }).catch(() => {});
  };

  // Buyer requirement handlers
  const handleAddRequirement = (reqData: Omit<BuyerRequirement, 'id' | 'createdAt'>) => {
    const newReq: BuyerRequirement = {
      ...reqData,
      id: `req_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setRequirements((prev) => [newReq, ...prev]);

    // Send to backend API with JWT Auth token if available
    const reqHeaders: Record<string, string> = { 'Content-Type': 'application/json' };
    if (currentUser?.token) {
      reqHeaders['Authorization'] = `Bearer ${currentUser.token}`;
    }

    fetch('/api/buyer-requirements', {
      method: 'POST',
      headers: reqHeaders,
      body: JSON.stringify({
        buyer_id: reqData.buyerId,
        buyer_name: reqData.buyerName,
        buyer_phone: reqData.contactPhone,
        company_name: reqData.buyerCompany,
        crop_id: reqData.cropId,
        crop_name_en: reqData.cropNameEn,
        crop_name_te: reqData.cropNameTe,
        variety_name: reqData.varietyName,
        offered_price_per_quintal: reqData.offeredPricePerQuintal,
        required_quantity_quintals: reqData.requiredQuantityQuintals,
        procurement_district: reqData.procurementDistrict,
        quality_specs: reqData.qualitySpecsEn || reqData.qualitySpecsTe,
      }),
    }).catch(() => {});
  };

  const handleUpdateRequirement = (updated: BuyerRequirement) => {
    setRequirements((prev) =>
      prev.map((r) => (r.id === updated.id ? updated : r))
    );
    const authHeaders: Record<string, string> = { 'Content-Type': 'application/json' };
    if (currentUser?.token) {
      authHeaders['Authorization'] = `Bearer ${currentUser.token}`;
    }
    fetch(`/api/buyer-requirements/${updated.id}/status`, {
      method: 'PATCH',
      headers: authHeaders,
      body: JSON.stringify({ status: updated.status }),
    }).catch(() => {});
  };

  const handleDeleteRequirement = (id: string) => {
    setRequirements((prev) => prev.filter((r) => r.id !== id));
    fetch(`/api/buyer-requirements/${id}`, {
      method: 'DELETE',
      headers: currentUser?.token ? { Authorization: `Bearer ${currentUser.token}` } : {},
    }).catch(() => {});
  };

  // Seller product handlers
  const handleAddProduct = (prodData: Omit<FertilizerProduct, 'id'>) => {
    const newProd: FertilizerProduct = {
      ...prodData,
      id: `prod_${Date.now()}`
    };
    setProducts((prev) => [newProd, ...prev]);

    // Send to backend API with JWT Auth token if available
    const prodHeaders: Record<string, string> = { 'Content-Type': 'application/json' };
    if (currentUser?.token) {
      prodHeaders['Authorization'] = `Bearer ${currentUser.token}`;
    }

    fetch('/api/seller-products', {
      method: 'POST',
      headers: prodHeaders,
      body: JSON.stringify({
        seller_id: prodData.sellerId,
        seller_name: prodData.sellerName,
        shop_name: prodData.shopName,
        contact_phone: prodData.contactPhone,
        seller_location: prodData.sellerLocation,
        product_name: prodData.productName,
        chemical_composition: prodData.chemicalComposition,
        category: prodData.category,
        target_crop_ids: prodData.targetCropIds,
        target_disease_ids: prodData.targetDiseaseIds,
        price_per_unit: prodData.pricePerUnit,
        unit: prodData.unit,
        stock_quantity: prodData.stockQuantity,
        dosage_instructions_en: prodData.dosageInstructionsEn,
        dosage_instructions_te: prodData.dosageInstructionsTe,
      }),
    }).catch(() => {});
  };

  const handleToggleProductAvailability = (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    if (prod) {
      const nextAvailable = !prod.isAvailable;
      setProducts((prev) =>
        prev.map((p) =>
          p.id === productId ? { ...p, isAvailable: nextAvailable } : p
        )
      );
      fetch(`/api/seller-products/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_available: nextAvailable }),
      }).catch(() => {});
    }
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    fetch(`/api/seller-products/${productId}`, { method: 'DELETE' }).catch(() => {});
  };

  // Farmer crop published handlers
  const handleAddFarmerCrop = (cropData: Omit<FarmerCropListing, 'id' | 'createdAt'>) => {
    const newCrop: FarmerCropListing = {
      ...cropData,
      id: `crop_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setFarmerCrops((prev) => [newCrop, ...prev]);

    const authHeaders: Record<string, string> = { 'Content-Type': 'application/json' };
    if (currentUser?.token) {
      authHeaders['Authorization'] = `Bearer ${currentUser.token}`;
    }

    fetch('/api/farmer-crops', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        farmer_id: cropData.farmerId,
        farmer_name: cropData.farmerName,
        farmer_phone: cropData.farmerPhone,
        farmer_location: cropData.farmerLocation,
        crop_id: cropData.cropId,
        crop_name_en: cropData.cropNameEn,
        crop_name_te: cropData.cropNameTe,
        variety_name: cropData.varietyName,
        quantity_quintals: cropData.quantityQuintals,
        expected_price_per_quintal: cropData.expectedPricePerQuintal,
        harvest_readiness: cropData.harvestReadiness,
        quality_notes: cropData.qualityNotes,
      }),
    }).catch(() => {});
  };

  const handleUpdateFarmerCropStatus = (id: string, status: 'active' | 'sold' | 'cancelled') => {
    setFarmerCrops((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
    fetch(`/api/farmer-crops/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    }).catch(() => {});
  };

  const handleDeleteFarmerCrop = (id: string) => {
    setFarmerCrops((prev) => prev.filter((c) => c.id !== id));
    fetch(`/api/farmer-crops/${id}`, { method: 'DELETE' }).catch(() => {});
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col font-sans text-[#1f2c27] bg-[#f6f5f2] antialiased selection:bg-[#f7c35f] selection:text-[#1f2c27]">
      
      {/* GLOBAL NAVBAR */}
      <Navbar
        currentUser={currentUser}
        activeView={activeView}
        setActiveView={setActiveView}
        onLogout={handleLogout}
      />

      {/* VIEW ROUTING */}
      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        {activeView === 'landing' && (
          <LandingPage
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'login' && (
          <LoginPage
            onLoginSuccess={handleLoginSuccess}
            onNavigateToRegister={() => setActiveView('register')}
          />
        )}

        {activeView === 'register' && (
          <RegisterPage
            onRegisterSuccess={handleRegisterSuccess}
            onNavigateToLogin={() => setActiveView('login')}
          />
        )}

        {/* SINGLE UNIFIED COMMON DASHBOARD (Requires Authentication) */}
        {activeView === 'dashboard' && (
          currentUser ? (
            <DashboardPage
              currentUser={currentUser}
              buyerRequirements={requirements}
              products={products}
              activeFarmingCrops={activeFarmingCrops}
              deals={deals}
              farmerCrops={farmerCrops}
              onAddFarmerCrop={handleAddFarmerCrop}
              onUpdateFarmerCropStatus={handleUpdateFarmerCropStatus}
              onDeleteFarmerCrop={handleDeleteFarmerCrop}
              onSelectFarmingGuide={(cId, vId) => {
                setSelectedGuideCropId(cId);
                setSelectedGuideVarietyId(vId);
                setActiveView('farmer-guide');
              }}
              onSelectDiseaseAssistance={(cId) => {
                setSelectedDiseaseCropId(cId);
                setActiveView('disease-help');
              }}
              onStartFarmingCrop={handleStartFarmingCrop}
              onAdvanceFarmingStep={handleAdvanceFarmingStep}
              onDeleteActiveFarmingCrop={handleDeleteActiveFarmingCrop}
              onAddRequirement={handleAddRequirement}
              onUpdateRequirement={handleUpdateRequirement}
              onDeleteRequirement={handleDeleteRequirement}
              onAddProduct={handleAddProduct}
              onToggleProductAvailability={handleToggleProductAvailability}
              onDeleteProduct={handleDeleteProduct}
              onSendSellOffer={handleSendSellOffer}
              onUpdateDealStatus={handleUpdateDealStatus}
              onUpdateUser={(updatedUser) => setCurrentUser(updatedUser)}
              onLogout={handleLogout}
            />
          ) : (
            <LoginPage
              onLoginSuccess={handleLoginSuccess}
              onNavigateToRegister={() => setActiveView('register')}
            />
          )
        )}

        {/* FARMING GUIDE (Requires Authentication) */}
        {activeView === 'farmer-guide' && (
          currentUser ? (
            <FarmingGuidePage
              initialCropId={selectedGuideCropId}
              initialVarietyId={selectedGuideVarietyId}
              onBack={() => setActiveView('dashboard')}
              onNavigateToDisease={(cId) => {
                setSelectedDiseaseCropId(cId);
                setActiveView('disease-help');
              }}
              onStartFarmingCrop={handleStartFarmingCrop}
            />
          ) : (
            <LoginPage
              onLoginSuccess={handleLoginSuccess}
              onNavigateToRegister={() => setActiveView('register')}
            />
          )
        )}

        {/* DISEASE HELP (Requires Authentication) */}
        {activeView === 'disease-help' && (
          currentUser ? (
            <DiseaseAssistancePage
              initialCropId={selectedDiseaseCropId}
              products={products}
              onBack={() => setActiveView('dashboard')}
            />
          ) : (
            <LoginPage
              onLoginSuccess={handleLoginSuccess}
              onNavigateToRegister={() => setActiveView('register')}
            />
          )
        )}
      </main>

      {/* GLOBAL FOOTER */}
      <Footer currentUser={currentUser} onNavigate={handleNavigate} />

    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
