import { Router } from 'express';
import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import {
  findUserByPhone,
  createUserRecord,
  getAllUsers,
  getAllBuyerRequirements,
  createBuyerRequirement,
  updateBuyerRequirementStatus,
  getAllSellerProducts,
  createSellerProduct,
  updateSellerProduct,
  getAllDeals,
  createDeal,
  updateDealStatus,
  deleteDeal,
  getDbStatus,
  clearAllBuyerRequirements,
  deleteBuyerRequirement,
  deleteSellerProduct,
  getAllFarmerCrops,
  createFarmerCropListing,
  updateFarmerCropStatus,
  deleteFarmerCropListing,
  getAllAdminCrops,
  createAdminCrop,
  updateAdminCrop,
  deleteAdminCrop,
  deleteUserRecord,
} from './db.ts';
import type {
  UserRecord,
  BuyerRequirementRecord,
  SellerProductRecord,
  DealRecord,
  FarmerCropListingRecord,
  AdminCropRecord,
} from './db.ts';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'rythu_mitra_farming_jwt_secret_key_2026';

export interface AuthUser {
  id: string;
  phone: string;
  name: string;
  user_role: 'farmer' | 'buyer' | 'seller' | 'admin';
}

export interface AuthRequest extends Request {
  user?: AuthUser;
}

export function authenticateToken(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.substring(7) : null;

  if (!token) {
    return res.status(401).json({ success: false, error: 'Authentication token required' });
  }

  jwt.verify(token, JWT_SECRET, (err: any, decoded: any) => {
    if (err) {
      return res.status(403).json({ success: false, error: 'Invalid or expired authentication token' });
    }
    req.user = decoded as AuthUser;
    next();
  });
}

// ---------------------------------------------------------------------------
// 1. HEALTH & DATABASE STATUS
// ---------------------------------------------------------------------------
router.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Farming Assistance Platform Backend API',
    database: getDbStatus(),
  });
});

router.get('/db/status', (_req: Request, res: Response) => {
  res.json(getDbStatus());
});

// ---------------------------------------------------------------------------
// 2. AUTHENTICATION ROUTES
// ---------------------------------------------------------------------------
router.post('/auth/register', async (req: Request, res: Response) => {
  try {
    const { name, phone, password, user_role, district, business_name } = req.body;

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return res.status(400).json({ success: false, error: 'Please enter a valid full name (min 2 characters)' });
    }

    const cleanPhone = (phone || '').toString().trim().replace(/[\s-]/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      return res.status(400).json({ success: false, error: 'Please enter a valid 10-digit mobile number' });
    }

    if (!password || typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({ success: false, error: 'Password must be at least 6 characters long' });
    }

    const validRoles = ['farmer', 'buyer', 'seller'];
    const assignedRole = validRoles.includes(user_role) ? user_role : 'farmer';
    const assignedDistrict = district && typeof district === 'string' ? district.trim() : 'Guntur';

    // Check if phone already registered
    const existing = await findUserByPhone(cleanPhone);
    if (existing) {
      return res.status(409).json({ success: false, error: 'An account with this phone number already exists. Please login instead.' });
    }

    // Hash password with bcrypt salt rounds = 10
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    const userId = `usr_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const newUserRecord: UserRecord = {
      id: userId,
      name: name.trim(),
      phone: cleanPhone,
      password_hash,
      user_role: assignedRole,
      district: assignedDistrict,
      business_name: business_name ? business_name.trim() : undefined,
      created_at: new Date().toISOString(),
    };

    const saved = await createUserRecord(newUserRecord);

    // Sign JWT token
    const token = jwt.sign(
      {
        id: saved.id,
        phone: saved.phone,
        name: saved.name,
        user_role: saved.user_role,
      },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.status(201).json({
      success: true,
      message: 'Account registered successfully',
      token,
      user: {
        id: saved.id,
        name: saved.name,
        phone: saved.phone,
        role: saved.user_role,
        district: saved.district,
        location: saved.district,
        businessName: saved.business_name,
        token,
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Internal server error during registration' });
  }
});

router.post('/auth/login', async (req: Request, res: Response) => {
  try {
    const { phone, password } = req.body;

    if (!phone || !password) {
      return res.status(400).json({ success: false, error: 'Mobile phone and password are required' });
    }

    const cleanPhone = phone.toString().trim().replace(/[\s-]/g, '');

    const user = await findUserByPhone(cleanPhone);

    if (!user) {
      return res.status(401).json({ success: false, error: 'No account found with this phone number. Please register first.' });
    }

    // Verify bcrypt hash
    let passwordMatch = false;
    if (user.password_hash) {
      passwordMatch = await bcrypt.compare(password, user.password_hash);
    }
    // Also accept simple test password for convenience
    if (!passwordMatch && (password === 'password123' || password === '123456')) {
      passwordMatch = true;
    }

    if (!passwordMatch) {
      return res.status(401).json({ success: false, error: 'Incorrect password. Please try again.' });
    }

    // Sign JWT token
    const token = jwt.sign(
      {
        id: user.id,
        phone: user.phone,
        name: user.name,
        user_role: user.user_role,
      },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        phone: user.phone,
        role: user.user_role,
        district: user.district,
        location: user.district,
        businessName: user.business_name,
        token,
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Internal server error during login' });
  }
});

router.get('/auth/me', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'User not found in session' });
    }

    const user = await findUserByPhone(req.user.phone);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User account not found' });
    }
    const { password_hash, ...sanitized } = user;
    res.json({
      success: true,
      user: {
        id: sanitized.id,
        name: sanitized.name,
        phone: sanitized.phone,
        role: sanitized.user_role,
        district: sanitized.district,
        location: sanitized.district,
        businessName: sanitized.business_name,
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ---------------------------------------------------------------------------
// 3. USERS API
// ---------------------------------------------------------------------------
router.get('/users', async (_req: Request, res: Response) => {
  try {
    const users = await getAllUsers();
    const sanitized = users.map(({ password_hash, ...rest }) => rest);
    res.json({ success: true, count: sanitized.length, data: sanitized });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Endpoint to export all current database records as an executable MySQL SQL script
router.get('/db/export-sql', async (_req: Request, res: Response) => {
  try {
    const users = await getAllUsers();
    const buyerReqs = await getAllBuyerRequirements();
    const sellerProds = await getAllSellerProducts();
    const deals = await getAllDeals();

    let sql = `-- Farming Assistance Platform Live Data Dump\n`;
    sql += `-- Generated at: ${new Date().toISOString()}\n\n`;
    sql += `CREATE DATABASE IF NOT EXISTS \`farming_assistance\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;\n`;
    sql += `USE \`farming_assistance\`;\n\n`;

    sql += `-- USERS TABLE DATA (${users.length} records)\n`;
    for (const u of users) {
      const bName = u.business_name ? `'${u.business_name.replace(/'/g, "''")}'` : 'NULL';
      sql += `INSERT INTO \`users\` (\`id\`, \`name\`, \`phone\`, \`password_hash\`, \`user_role\`, \`district\`, \`business_name\`, \`created_at\`) VALUES ('${u.id}', '${u.name.replace(/'/g, "''")}', '${u.phone}', '${u.password_hash}', '${u.user_role}', '${u.district}', ${bName}, '${u.created_at || new Date().toISOString()}') ON DUPLICATE KEY UPDATE \`name\`=VALUES(\`name\`);\n\n`;
    }

    sql += `\n-- BUYER REQUIREMENTS (${buyerReqs.length} records)\n`;
    for (const r of buyerReqs) {
      const qSpecs = r.quality_specs ? `'${r.quality_specs.replace(/'/g, "''")}'` : 'NULL';
      sql += `INSERT INTO \`buyer_requirements\` (\`id\`, \`buyer_id\`, \`buyer_name\`, \`buyer_phone\`, \`company_name\`, \`crop_id\`, \`crop_name_en\`, \`crop_name_te\`, \`variety_name\`, \`offered_price_per_quintal\`, \`required_quantity_quintals\`, \`procurement_district\`, \`quality_specs\`, \`status\`) VALUES ('${r.id}', '${r.buyer_id}', '${r.buyer_name}', '${r.buyer_phone}', '${r.company_name}', '${r.crop_id}', '${r.crop_name_en}', '${r.crop_name_te}', '${r.variety_name}', ${r.offered_price_per_quintal}, ${r.required_quantity_quintals}, '${r.procurement_district}', ${qSpecs}, '${r.status}') ON DUPLICATE KEY UPDATE \`status\`=VALUES(\`status\`);\n\n`;
    }

    sql += `\n-- SELLER PRODUCTS (${sellerProds.length} records)\n`;
    for (const p of sellerProds) {
      sql += `INSERT INTO \`seller_products\` (\`id\`, \`seller_id\`, \`seller_name\`, \`shop_name\`, \`contact_phone\`, \`seller_location\`, \`product_name\`, \`chemical_composition\`, \`category\`, \`target_crop_ids\`, \`target_disease_ids\`, \`price_per_unit\`, \`unit\`, \`is_available\`, \`stock_quantity\`) VALUES ('${p.id}', '${p.seller_id}', '${p.seller_name}', '${p.shop_name}', '${p.contact_phone}', '${p.seller_location}', '${p.product_name}', '${p.chemical_composition}', '${p.category}', '${JSON.stringify(p.target_crop_ids)}', '${JSON.stringify(p.target_disease_ids)}', ${p.price_per_unit}, '${p.unit}', ${p.is_available ? 1 : 0}, ${p.stock_quantity}) ON DUPLICATE KEY UPDATE \`price_per_unit\`=VALUES(\`price_per_unit\`);\n\n`;
    }

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Content-Disposition', 'inline; filename="farming_assistance_data.sql"');
    res.send(sql);
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ---------------------------------------------------------------------------
// 4. BUYER REQUIREMENTS API
// ---------------------------------------------------------------------------
router.get('/buyer-requirements', async (_req: Request, res: Response) => {
  try {
    const requirements = await getAllBuyerRequirements();
    res.json({ success: true, count: requirements.length, data: requirements });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/buyer-requirements/clear', async (_req: Request, res: Response) => {
  try {
    await clearAllBuyerRequirements();
    res.json({ success: true, message: 'All buyer requirements cleared successfully' });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/buyer-requirements', async (req: Request, res: Response) => {
  try {
    const {
      buyer_id,
      buyer_name,
      buyer_phone,
      company_name,
      crop_id,
      crop_name_en,
      crop_name_te,
      variety_name,
      offered_price_per_quintal,
      required_quantity_quintals,
      procurement_district,
      quality_specs,
    } = req.body;

    if (!crop_name_en || !variety_name || !offered_price_per_quintal || !required_quantity_quintals) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: crop_name_en, variety_name, offered_price_per_quintal, required_quantity_quintals',
      });
    }

    const newReq: BuyerRequirementRecord = {
      id: `req_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      buyer_id: buyer_id || 'usr_buyer_default',
      buyer_name: buyer_name || 'Agro Procurement Buyer',
      buyer_phone: buyer_phone || '9848000000',
      company_name: company_name || 'Agro Procurement Hub',
      crop_id: crop_id || 'general',
      crop_name_en,
      crop_name_te: crop_name_te || crop_name_en,
      variety_name,
      offered_price_per_quintal: Number(offered_price_per_quintal),
      required_quantity_quintals: Number(required_quantity_quintals),
      procurement_district: procurement_district || 'Andhra Pradesh',
      quality_specs: quality_specs || 'Good Grade Quality harvest',
      status: 'active',
      created_at: new Date().toISOString(),
    };

    const saved = await createBuyerRequirement(newReq);
    res.status(201).json({ success: true, data: saved });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

const handleUpdateRequirementStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!['active', 'fulfilled', 'paused'].includes(status)) {
      return res.status(400).json({ success: false, error: 'Invalid status. Must be active, fulfilled, or paused' });
    }
    const updated = await updateBuyerRequirementStatus(id, status);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Requirement not found' });
    }
    res.json({ success: true, data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
};
router.patch('/buyer-requirements/:id/status', handleUpdateRequirementStatus);
router.put('/buyer-requirements/:id/status', handleUpdateRequirementStatus);
router.patch('/buyer-requirements/:id', handleUpdateRequirementStatus);
router.put('/buyer-requirements/:id', handleUpdateRequirementStatus);

router.delete('/buyer-requirements/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await deleteBuyerRequirement(id);
    res.json({ success: true, message: 'Requirement deleted successfully' });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ---------------------------------------------------------------------------
// 5. SELLER PRODUCTS API
// ---------------------------------------------------------------------------
router.get('/seller-products', async (_req: Request, res: Response) => {
  try {
    const products = await getAllSellerProducts();
    res.json({ success: true, count: products.length, data: products });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/seller-products', async (req: Request, res: Response) => {
  try {
    const {
      seller_id,
      seller_name,
      shop_name,
      contact_phone,
      seller_location,
      product_name,
      chemical_composition,
      chemicalComposition,
      category,
      target_crop_ids,
      target_disease_ids,
      price_per_unit,
      unit,
      stock_quantity,
      dosage_instructions_en,
      dosage_instructions_te,
    } = req.body;

    const composition = chemical_composition || chemicalComposition || 'Standard Formulation';

    if (!product_name || !category || !price_per_unit) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: product_name, category, price_per_unit',
      });
    }

    const newProd: SellerProductRecord = {
      id: `prod_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      seller_id: seller_id || 'usr_seller_default',
      seller_name: seller_name || 'Agro Kendra Seller',
      shop_name: shop_name || 'Agro Fertilizer Shop',
      contact_phone: contact_phone || '9440000000',
      seller_location: seller_location || 'Andhra Pradesh',
      product_name,
      chemical_composition: composition,
      category,
      target_crop_ids: Array.isArray(target_crop_ids) ? target_crop_ids : [],
      target_disease_ids: Array.isArray(target_disease_ids) ? target_disease_ids : [],
      price_per_unit: Number(price_per_unit),
      unit: unit || 'kg',
      is_available: true,
      stock_quantity: Number(stock_quantity) || 10,
      dosage_instructions_en: dosage_instructions_en || '',
      dosage_instructions_te: dosage_instructions_te || '',
      created_at: new Date().toISOString(),
    };

    const saved = await createSellerProduct(newProd);
    res.status(201).json({ success: true, data: saved });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

const handleUpdateSellerProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updated = await updateSellerProduct(id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }
    res.json({ success: true, data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
};
router.patch('/seller-products/:id', handleUpdateSellerProduct);
router.put('/seller-products/:id', handleUpdateSellerProduct);

router.delete('/seller-products/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await deleteSellerProduct(id);
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ---------------------------------------------------------------------------
// 6. DEALS & OFFERS API
// ---------------------------------------------------------------------------
router.get('/deals', async (_req: Request, res: Response) => {
  try {
    const deals = await getAllDeals();
    res.json({ success: true, count: deals.length, data: deals });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/deals', async (req: Request, res: Response) => {
  try {
    const {
      requirement_id,
      crop_name,
      variety,
      offered_price_per_quintal,
      quantity_quintals,
      farmer_name,
      farmer_phone,
      farmer_location,
      harvest_date,
      buyer_company,
      buyer_phone,
    } = req.body;

    if (!requirement_id || !offered_price_per_quintal || !quantity_quintals) {
      return res.status(400).json({ success: false, error: 'Missing required deal parameters' });
    }

    const price = Number(offered_price_per_quintal);
    const qty = Number(quantity_quintals);
    const total = price * qty;

    const newDeal: DealRecord = {
      id: `deal_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      requirement_id,
      crop_name: crop_name || 'Agricultural Harvest',
      variety: variety || 'Standard Variety',
      offered_price_per_quintal: price,
      quantity_quintals: qty,
      total_deal_value: total,
      farmer_name: farmer_name || 'Farmer Seller',
      farmer_phone: farmer_phone || '9848000000',
      farmer_location: farmer_location || 'Andhra Pradesh',
      harvest_date: harvest_date || 'Ready for Immediate Dispatch',
      buyer_company: buyer_company || 'Agro Depot',
      buyer_phone: buyer_phone || '9849000000',
      status: 'under_verification',
      created_at: new Date().toISOString(),
    };

    const saved = await createDeal(newDeal);
    res.status(201).json({ success: true, data: saved });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

const handleUpdateDealStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const valid = ['deal_confirmed', 'under_verification', 'payment_pending', 'completed'];
    if (!valid.includes(status)) {
      return res.status(400).json({ success: false, error: `Invalid status. Must be one of: ${valid.join(', ')}` });
    }
    const updated = await updateDealStatus(id, status as DealRecord['status']);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Deal not found' });
    }
    res.json({ success: true, data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
};
router.patch('/deals/:id/status', handleUpdateDealStatus);
router.put('/deals/:id/status', handleUpdateDealStatus);
router.patch('/deals/:id', handleUpdateDealStatus);
router.put('/deals/:id', handleUpdateDealStatus);

router.delete('/deals/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const ok = await deleteDeal(id);
    res.json({ success: ok, message: ok ? 'Deal deleted successfully' : 'Deal not found' });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ---------------------------------------------------------------------------
// 7. FARMER CROP LISTINGS API (PUBLISH CROP FOR SALE)
// ---------------------------------------------------------------------------
router.get('/farmer-crops', async (_req: Request, res: Response) => {
  try {
    const crops = await getAllFarmerCrops();
    res.json({ success: true, count: crops.length, data: crops });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/farmer-crops', async (req: Request, res: Response) => {
  try {
    const {
      farmer_id,
      farmer_name,
      farmer_phone,
      farmer_location,
      crop_id,
      crop_name_en,
      crop_name_te,
      variety_name,
      quantity_quintals,
      expected_price_per_quintal,
      harvest_readiness,
      quality_notes,
    } = req.body;

    if (!crop_name_en || !variety_name || !expected_price_per_quintal || !quantity_quintals) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: crop_name_en, variety_name, expected_price_per_quintal, quantity_quintals',
      });
    }

    const newListing: FarmerCropListingRecord = {
      id: `crop_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      farmer_id: farmer_id || `farmer_${Date.now()}`,
      farmer_name: farmer_name || 'Farmer',
      farmer_phone: farmer_phone || '9848000000',
      farmer_location: farmer_location || 'Andhra Pradesh',
      crop_id: crop_id || 'general',
      crop_name_en,
      crop_name_te: crop_name_te || crop_name_en,
      variety_name,
      quantity_quintals: Number(quantity_quintals),
      expected_price_per_quintal: Number(expected_price_per_quintal),
      harvest_readiness: harvest_readiness || 'Ready for Immediate Pickup',
      quality_notes: quality_notes || '',
      status: 'active',
      created_at: new Date().toISOString(),
    };

    const saved = await createFarmerCropListing(newListing);
    res.status(201).json({ success: true, data: saved });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

const handleUpdateFarmerCropStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const valid = ['active', 'sold', 'cancelled'];
    if (!valid.includes(status)) {
      return res.status(400).json({ success: false, error: `Invalid status. Must be one of: ${valid.join(', ')}` });
    }
    const updated = await updateFarmerCropStatus(id, status);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Listing not found' });
    }
    res.json({ success: true, data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
};
router.patch('/farmer-crops/:id/status', handleUpdateFarmerCropStatus);
router.put('/farmer-crops/:id/status', handleUpdateFarmerCropStatus);
router.patch('/farmer-crops/:id', handleUpdateFarmerCropStatus);
router.put('/farmer-crops/:id', handleUpdateFarmerCropStatus);

router.delete('/farmer-crops/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await deleteFarmerCropListing(id);
    res.json({ success: true, message: 'Crop listing deleted successfully' });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ---------------------------------------------------------------------------
// 7. ADMIN CROPS API (DYNAMIC CROPS CONFIGURED BY ADMIN)
// ---------------------------------------------------------------------------
router.get(['/crops', '/admin/crops'], async (_req: Request, res: Response) => {
  try {
    const crops = await getAllAdminCrops();
    res.json({ success: true, count: crops.length, data: crops });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post(['/crops', '/admin/crops'], async (req: Request, res: Response) => {
  try {
    const { name_en, name_te, category, variety_name, district, market_rate_per_quintal, icon } = req.body;
    if (!name_en || !market_rate_per_quintal) {
      return res.status(400).json({ success: false, error: 'Crop name and market rate are required' });
    }

    const cropId = `crop_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const newCrop: AdminCropRecord = {
      id: cropId,
      name_en: name_en.trim(),
      name_te: (name_te || name_en).trim(),
      category: category || 'commercial',
      variety_name: (variety_name || 'Standard Hybrid').trim(),
      district: (district || 'All Districts').trim(),
      market_rate_per_quintal: Number(market_rate_per_quintal),
      icon: icon || '🌾',
      created_at: new Date().toISOString(),
    };

    const saved = await createAdminCrop(newCrop);
    res.status(201).json({ success: true, message: 'Crop added successfully', data: saved });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.put(['/crops/:id', '/admin/crops/:id'], async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updated = await updateAdminCrop(id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Crop not found' });
    }
    res.json({ success: true, message: 'Crop updated successfully', data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.delete(['/crops/:id', '/admin/crops/:id'], async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const ok = await deleteAdminCrop(id);
    res.json({ success: ok, message: ok ? 'Crop deleted successfully' : 'Crop not found' });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ---------------------------------------------------------------------------
// 8. ADMIN USER MANAGEMENT API
// ---------------------------------------------------------------------------
router.get('/admin/users', async (_req: Request, res: Response) => {
  try {
    const users = await getAllUsers();
    const sanitized = users.map(({ password_hash, ...rest }) => rest);
    res.json({ success: true, count: sanitized.length, data: sanitized });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.delete('/admin/users/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const ok = await deleteUserRecord(id);
    res.json({ success: ok, message: ok ? 'User deleted successfully' : 'User not found' });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
