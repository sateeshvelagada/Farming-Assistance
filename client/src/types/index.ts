export type Language = 'en' | 'te';

export type UserRole = 'farmer' | 'buyer' | 'seller' | 'user' | 'admin';

export interface AdminCrop {
  id: string;
  nameEn: string;
  nameTe: string;
  category: string;
  varietyName: string;
  district: string;
  marketRatePerQuintal: number;
  icon: string;
  createdAt?: string;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  role?: UserRole;
  location: string;
  district?: string;
  businessName?: string; // Shop or company name
  address?: string;
  email?: string;
  gstNumber?: string;
  buyingCapacityQuintals?: number;
  paymentTerms?: string;
  preferredCrops?: string[];
  isBuyerProfileCompleted?: boolean;
  token?: string;
}

export interface ActiveFarmingCrop {
  id: string;
  userId?: string;
  cropId: string;
  cropNameEn: string;
  cropNameTe: string;
  varietyId: string;
  varietyName: string;
  startedAt: string; // ISO date
  startDateFormatted?: string;
  currentDayNumber?: number;
  durationDays: number;
  totalSteps: number;
  currentStepIndex: number;
  lastUpdated?: string;
  status: 'active' | 'in_progress' | 'completed';
  notes?: string;
}

export interface CropVarietyDemand {
  id: string;
  cropId: string;
  cropNameEn: string;
  cropNameTe: string;
  varietyName: string;
  demandLevel: 'high' | 'medium' | 'low';
  averagePricePerKg: number;
  averagePricePerQuintal: number;
  activeBuyerCount: number;
  estimatedProfitability: 'very_high' | 'high' | 'moderate';
  season: string;
  durationDays: number;
  descriptionEn: string;
  descriptionTe: string;
}

export interface Crop {
  id: string;
  nameEn: string;
  nameTe: string;
  category: 'cereals' | 'commercial' | 'pulses' | 'spices' | 'vegetables';
  icon: string;
  image: string;
  suitableDistricts: string[];
  varieties: CropVarietyDemand[];
}

export interface FarmingStep {
  stepNumber: number;
  titleEn: string;
  titleTe: string;
  durationEn: string;
  durationTe: string;
  descriptionEn: string;
  descriptionTe: string;
  keyPracticesEn?: string[];
  keyPracticesTe?: string[];
  warningEn?: string;
  warningTe?: string;
  image?: string;
  correctMethodEn?: string;
  correctMethodTe?: string;
  mistakesToAvoidEn?: string;
  mistakesToAvoidTe?: string;
}

export interface CropFarmingGuide {
  cropId: string;
  varietyId: string;
  cropNameEn: string;
  cropNameTe: string;
  varietyName: string;
  totalDurationDays: number;
  idealSoilEn: string;
  idealSoilTe: string;
  waterRequirementEn: string;
  waterRequirementTe: string;
  expectedYieldPerAcreEn: string;
  expectedYieldPerAcreTe: string;
  steps: FarmingStep[];
}

export interface ScientificTreatment {
  type: 'fungicide' | 'pesticide' | 'organic_botanical' | 'nutrient_booster';
  titleEn: string;
  titleTe: string;
  genericSaltEn: string; // Generic Chemical / Botanical salt name, e.g. "Tricyclazole 75% WP"
  genericSaltTe: string;
  dosageEn: string; // e.g. "120 g / acre in 200 L water"
  dosageTe: string; // e.g. "ఎకరాకు 120 గ్రాములు 200 లీటర్ల నీటిలో"
  modeOfActionEn: string; // Biological mode of action
  modeOfActionTe: string;
  applicationTimingEn: string;
  applicationTimingTe: string;
  urgency: 'immediate_curative' | 'preventive_early' | 'recovery_foliar';
}

export interface FertilizerProduct {
  id: string;
  sellerId: string;
  sellerName: string;
  shopName: string;
  contactPhone: string;
  sellerLocation: string;
  productName: string;
  chemicalComposition: string;
  category: 'fungicide' | 'pesticide' | 'bio_fertilizer' | 'micronutrient' | 'soil_booster';
  targetCropIds: string[];
  targetDiseaseIds: string[];
  pricePerUnit: number;
  unit: 'kg' | 'liter' | 'pack' | 'bottle';
  isAvailable: boolean;
  stockQuantity: number;
  dosageInstructionsEn: string;
  dosageInstructionsTe: string;
  image?: string;
  ordersReceivedCount?: number;
  // Suitability details
  suitabilityReasonEn?: string;
  suitabilityReasonTe?: string;
  cureType?: 'direct_cure' | 'preventive_shield' | 'recovery_nutrient';
}

export interface CropDisease {
  id: string;
  cropId: string;
  cropNameEn: string;
  cropNameTe: string;
  diseaseNameEn: string;
  diseaseNameTe: string;
  symptomsEn: string[];
  symptomsTe: string[];
  causesEn: string;
  causesTe: string;
  preventionEn: string[];
  preventionTe: string[];
  severity: 'high' | 'medium' | 'low';
  image?: string;
  // Enriched agronomic diagnosis fields
  scientificTreatments?: ScientificTreatment[];
  fertilizerNutrientAdviceEn?: string;
  fertilizerNutrientAdviceTe?: string;
  safeHarvestIntervalDays?: number;
}

export interface BuyerRequirement {
  id: string;
  buyerId: string;
  buyerName: string;
  buyerCompany: string;
  contactPhone: string;
  buyerLocation: string;
  buyerAddress?: string;
  cropId: string;
  cropNameEn: string;
  cropNameTe: string;
  varietyName: string;
  offeredPricePerQuintal: number;
  offeredPricePerKg: number;
  requiredQuantityQuintals: number;
  procurementDistrict: string;
  qualitySpecsEn: string;
  qualitySpecsTe: string;
  receivingPeriodDays?: number; // e.g. receiving period in days or date window
  status: 'active' | 'fulfilled' | 'paused';
  createdAt: string;
  offersReceivedCount?: number;
}

export interface SellOfferDeal {
  id: string;
  requirementId: string;
  buyerId: string;
  buyerName: string;
  buyerCompany: string;
  buyerPhone: string;
  buyerLocation: string;
  sellerId: string;
  sellerName: string;
  sellerPhone: string;
  sellerLocation: string;
  cropName: string;
  varietyName: string;
  offeredPricePerQuintal: number;
  agreedQuantityQuintals: number;
  sellerMessage?: string;
  status: 'request_sent' | 'deal_agreed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface FarmerCropListing {
  id: string;
  farmerId: string;
  farmerName: string;
  farmerPhone: string;
  farmerLocation: string;
  cropId: string;
  cropNameEn: string;
  cropNameTe: string;
  varietyName: string;
  quantityQuintals: number;
  expectedPricePerQuintal: number;
  expectedPricePerKg: number;
  harvestReadiness: string;
  qualityNotes?: string;
  status: 'active' | 'sold' | 'cancelled';
  createdAt: string;
}
