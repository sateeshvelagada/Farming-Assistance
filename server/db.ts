import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface DbConfig {
  host: string;
  port: number;
  user: string;
  password?: string;
  database: string;
  waitForConnections?: boolean;
  connectionLimit?: number;
}

let pool: mysql.Pool | null = null;
let isConnected = false;
let lastError: string | null = null;

export function getDbConfig(): DbConfig {
  const localConfigPath = path.resolve(__dirname, 'mysql.config.json');
  const rootConfigPath = path.resolve(process.cwd(), 'server/mysql.config.json');
  const configPath = fs.existsSync(localConfigPath) ? localConfigPath : rootConfigPath;
  let config: Partial<DbConfig> = {};
  if (fs.existsSync(configPath)) {
    try {
      config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    } catch {
      // fallback
    }
  }

  return {
    host: process.env.MYSQL_HOST || config.host || 'localhost',
    port: Number(process.env.MYSQL_PORT || config.port || 3306),
    user: process.env.MYSQL_USER || config.user || 'root',
    password: process.env.MYSQL_PASSWORD ?? config.password ?? '',
    database: process.env.MYSQL_DATABASE || config.database || 'farming_assistance',
    waitForConnections: true,
    connectionLimit: 10,
  };
}

export interface UserRecord {
  id: string;
  name: string;
  phone: string;
  password_hash: string;
  user_role: 'farmer' | 'buyer' | 'seller' | 'admin';
  district: string;
  business_name?: string;
  created_at?: string;
}

export interface BuyerRequirementRecord {
  id: string;
  buyer_id: string;
  buyer_name: string;
  buyer_phone: string;
  company_name: string;
  crop_id: string;
  crop_name_en: string;
  crop_name_te: string;
  variety_name: string;
  offered_price_per_quintal: number;
  required_quantity_quintals: number;
  procurement_district: string;
  quality_specs?: string;
  status: 'active' | 'fulfilled' | 'paused';
  created_at?: string;
}

export interface SellerProductRecord {
  id: string;
  seller_id: string;
  seller_name: string;
  shop_name: string;
  contact_phone: string;
  seller_location: string;
  product_name: string;
  chemical_composition: string;
  category: 'fungicide' | 'pesticide' | 'bio_fertilizer' | 'micronutrient' | 'soil_booster';
  target_crop_ids: string[];
  target_disease_ids: string[];
  price_per_unit: number;
  unit: 'kg' | 'liter' | 'pack' | 'bottle';
  is_available: boolean;
  stock_quantity: number;
  dosage_instructions_en?: string;
  dosage_instructions_te?: string;
  created_at?: string;
}

export interface DealRecord {
  id: string;
  requirement_id: string;
  crop_name: string;
  variety: string;
  offered_price_per_quintal: number;
  quantity_quintals: number;
  total_deal_value: number;
  farmer_name: string;
  farmer_phone: string;
  farmer_location: string;
  harvest_date: string;
  buyer_company: string;
  buyer_phone: string;
  status: 'deal_confirmed' | 'under_verification' | 'payment_pending' | 'completed';
  created_at?: string;
}

export interface FarmerCropListingRecord {
  id: string;
  farmer_id: string;
  farmer_name: string;
  farmer_phone: string;
  farmer_location: string;
  crop_id: string;
  crop_name_en: string;
  crop_name_te: string;
  variety_name: string;
  quantity_quintals: number;
  expected_price_per_quintal: number;
  harvest_readiness: string;
  quality_notes?: string;
  status: 'active' | 'sold' | 'cancelled';
  created_at?: string;
}

export interface AdminCropRecord {
  id: string;
  name_en: string;
  name_te: string;
  category: string;
  variety_name: string;
  district: string;
  market_rate_per_quintal: number;
  icon: string;
  created_at?: string;
}

// Resilient in-memory repository to guarantee zero-downtime with clean real user data
export const store = {
  users: [] as UserRecord[],
  buyerRequirements: [] as BuyerRequirementRecord[],
  sellerProducts: [] as SellerProductRecord[],
  deals: [] as DealRecord[],
  farmerCrops: [] as FarmerCropListingRecord[],
  adminCrops: [] as AdminCropRecord[],
};

export async function initTables(connection: mysql.PoolConnection) {
  try {
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(64) NOT NULL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(20) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        user_role ENUM('farmer', 'buyer', 'seller', 'admin') NOT NULL,
        district VARCHAR(100) NOT NULL,
        business_name VARCHAR(255) DEFAULT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_phone (phone),
        INDEX idx_role (user_role)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS buyer_requirements (
        id VARCHAR(64) NOT NULL PRIMARY KEY,
        buyer_id VARCHAR(64) NOT NULL,
        buyer_name VARCHAR(255) NOT NULL,
        buyer_phone VARCHAR(20) NOT NULL,
        company_name VARCHAR(255) NOT NULL,
        crop_id VARCHAR(64) NOT NULL,
        crop_name_en VARCHAR(100) NOT NULL,
        crop_name_te VARCHAR(100) NOT NULL,
        variety_name VARCHAR(150) NOT NULL,
        offered_price_per_quintal DECIMAL(10,2) NOT NULL,
        required_quantity_quintals INT NOT NULL,
        procurement_district VARCHAR(100) NOT NULL,
        quality_specs TEXT DEFAULT NULL,
        status ENUM('active', 'fulfilled', 'paused') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_crop_id (crop_id),
        INDEX idx_procurement_district (procurement_district),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS seller_products (
        id VARCHAR(64) NOT NULL PRIMARY KEY,
        seller_id VARCHAR(64) NOT NULL,
        seller_name VARCHAR(255) NOT NULL,
        shop_name VARCHAR(255) NOT NULL,
        contact_phone VARCHAR(20) NOT NULL,
        seller_location VARCHAR(150) NOT NULL,
        product_name VARCHAR(255) NOT NULL,
        chemical_composition VARCHAR(255) NOT NULL,
        category ENUM('fungicide', 'pesticide', 'bio_fertilizer', 'micronutrient', 'soil_booster') NOT NULL,
        target_crop_ids JSON NOT NULL,
        target_disease_ids JSON NOT NULL,
        price_per_unit DECIMAL(10,2) NOT NULL,
        unit ENUM('kg', 'liter', 'pack', 'bottle') NOT NULL,
        is_available TINYINT(1) DEFAULT 1,
        stock_quantity INT DEFAULT 0,
        dosage_instructions_en TEXT DEFAULT NULL,
        dosage_instructions_te TEXT DEFAULT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_seller_id (seller_id),
        INDEX idx_category (category),
        INDEX idx_is_available (is_available)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS sell_offer_deals (
        id VARCHAR(64) NOT NULL PRIMARY KEY,
        requirement_id VARCHAR(64) NOT NULL,
        crop_name VARCHAR(100) NOT NULL,
        variety VARCHAR(150) NOT NULL,
        offered_price_per_quintal DECIMAL(10,2) NOT NULL,
        quantity_quintals INT NOT NULL,
        total_deal_value DECIMAL(12,2) NOT NULL,
        farmer_name VARCHAR(255) NOT NULL,
        farmer_phone VARCHAR(20) NOT NULL,
        farmer_location VARCHAR(150) NOT NULL,
        harvest_date VARCHAR(50) NOT NULL,
        buyer_company VARCHAR(255) NOT NULL,
        buyer_phone VARCHAR(20) NOT NULL,
        status ENUM('deal_confirmed', 'under_verification', 'payment_pending', 'completed') DEFAULT 'under_verification',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_farmer_phone (farmer_phone),
        INDEX idx_requirement_id (requirement_id),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS farmer_crop_listings (
        id VARCHAR(64) NOT NULL PRIMARY KEY,
        farmer_id VARCHAR(64) NOT NULL,
        farmer_name VARCHAR(255) NOT NULL,
        farmer_phone VARCHAR(20) NOT NULL,
        farmer_location VARCHAR(150) NOT NULL,
        crop_id VARCHAR(64) NOT NULL,
        crop_name_en VARCHAR(100) NOT NULL,
        crop_name_te VARCHAR(100) NOT NULL,
        variety_name VARCHAR(150) NOT NULL,
        quantity_quintals INT NOT NULL,
        expected_price_per_quintal DECIMAL(10,2) NOT NULL,
        harvest_readiness VARCHAR(100) NOT NULL,
        quality_notes TEXT DEFAULT NULL,
        status ENUM('active', 'sold', 'cancelled') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_farmer_phone (farmer_phone),
        INDEX idx_crop_id (crop_id),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS admin_crops (
        id VARCHAR(64) NOT NULL PRIMARY KEY,
        name_en VARCHAR(100) NOT NULL,
        name_te VARCHAR(100) NOT NULL,
        category VARCHAR(100) NOT NULL,
        variety_name VARCHAR(150) NOT NULL,
        district VARCHAR(100) NOT NULL,
        market_rate_per_quintal DECIMAL(10,2) NOT NULL,
        icon VARCHAR(50) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_crop_name (name_en),
        INDEX idx_district (district)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    console.log('[Database] MySQL tables verified & initialized successfully (ready for real user data)');
  } catch (err: any) {
    console.error('[Database] Notice during MySQL table creation:', err.message);
  }
}

export async function initDb() {
  const config = getDbConfig();
  try {
    // Step 1: Automatically connect to MySQL server to create the database if it does not exist yet
    try {
      const serverConnection = await mysql.createConnection({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        connectTimeout: 5000,
      });
      await serverConnection.query(
        `CREATE DATABASE IF NOT EXISTS \`${config.database}\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
      );
      await serverConnection.end();
      console.log(`[Database] Auto-created/verified database "${config.database}" successfully`);
    } catch (dbCreateErr: any) {
      // If server is not reachable, this will be caught cleanly below
      console.warn(`[Database] Database auto-creation notice: ${dbCreateErr.message}`);
    }

    if (pool) {
      await pool.end().catch(() => {});
      pool = null;
    }

    // Step 2: Connect to the database pool and auto-create all required tables
    pool = mysql.createPool(config);
    const connection = await pool.getConnection();
    await connection.ping();
    await initTables(connection);
    connection.release();
    isConnected = true;
    lastError = null;
    console.log(`[Database] Successfully connected to MySQL at ${config.host}:${config.port}/${config.database}`);
  } catch (err: any) {
    isConnected = false;
    lastError = err.message || 'Unable to connect to MySQL';
    console.warn(`[Database] MySQL notice: ${lastError}`);
    console.warn(`[Database] Operating in-memory repository with real user data while awaiting local MySQL connection.`);
  }
}

// Automatically retry MySQL connection in the background every 30 seconds if offline
setInterval(async () => {
  if (!isConnected) {
    await initDb();
  }
}, 30000);

export function getDbStatus() {
  const config = getDbConfig();
  return {
    connected: isConnected,
    databaseEngine: 'MySQL',
    host: config.host,
    port: config.port,
    database: config.database,
    user: config.user,
    mode: isConnected ? 'Live MySQL Connected' : 'In-Memory Repository (Ready for MySQL)',
    lastError: isConnected ? null : lastError,
    configFile: 'server/mysql.config.json',
  };
}

// User Repository Operations
export async function findUserByPhone(phone: string): Promise<UserRecord | null> {
  if (isConnected && pool) {
    try {
      const [rows]: any = await pool.query('SELECT * FROM users WHERE phone = ? LIMIT 1', [phone]);
      if (rows && rows.length > 0) return rows[0] as UserRecord;
    } catch (e) {
      console.error('MySQL error in findUserByPhone:', e);
    }
  }
  return store.users.find((u) => u.phone === phone) || null;
}

export async function createUserRecord(user: UserRecord): Promise<UserRecord> {
  if (isConnected && pool) {
    try {
      await pool.query(
        'INSERT INTO users (id, name, phone, password_hash, user_role, district, business_name) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [user.id, user.name, user.phone, user.password_hash, user.user_role, user.district, user.business_name || null]
      );
      return user;
    } catch (e) {
      console.error('MySQL error in createUserRecord:', e);
    }
  }
  store.users.unshift(user);
  return user;
}

export async function getAllUsers(): Promise<UserRecord[]> {
  if (isConnected && pool) {
    try {
      const [rows]: any = await pool.query('SELECT * FROM users ORDER BY created_at DESC');
      return rows as UserRecord[];
    } catch (e) {
      console.error('MySQL error in getAllUsers:', e);
    }
  }
  return store.users;
}

// Buyer Requirements Repository Operations
export async function getAllBuyerRequirements(): Promise<BuyerRequirementRecord[]> {
  if (isConnected && pool) {
    try {
      const [rows]: any = await pool.query('SELECT * FROM buyer_requirements ORDER BY created_at DESC');
      return (rows || []) as BuyerRequirementRecord[];
    } catch (e) {
      console.error('MySQL error in getAllBuyerRequirements:', e);
    }
  }
  return store.buyerRequirements;
}

export async function createBuyerRequirement(req: BuyerRequirementRecord): Promise<BuyerRequirementRecord> {
  if (isConnected && pool) {
    try {
      await pool.query(
        `INSERT INTO buyer_requirements (
          id, buyer_id, buyer_name, buyer_phone, company_name, crop_id, crop_name_en, crop_name_te,
          variety_name, offered_price_per_quintal, required_quantity_quintals, procurement_district, quality_specs, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          req.id,
          req.buyer_id,
          req.buyer_name,
          req.buyer_phone,
          req.company_name,
          req.crop_id,
          req.crop_name_en,
          req.crop_name_te,
          req.variety_name,
          req.offered_price_per_quintal,
          req.required_quantity_quintals,
          req.procurement_district,
          req.quality_specs || null,
          req.status,
        ]
      );
      return req;
    } catch (e) {
      console.error('MySQL error in createBuyerRequirement:', e);
    }
  }
  store.buyerRequirements.unshift(req);
  return req;
}

export async function updateBuyerRequirementStatus(id: string, status: 'active' | 'fulfilled' | 'paused'): Promise<BuyerRequirementRecord | null> {
  if (isConnected && pool) {
    try {
      await pool.query('UPDATE buyer_requirements SET status = ? WHERE id = ?', [status, id]);
      const [rows]: any = await pool.query('SELECT * FROM buyer_requirements WHERE id = ? LIMIT 1', [id]);
      if (rows && rows.length > 0) return rows[0] as BuyerRequirementRecord;
    } catch (e) {
      console.error('MySQL error in updateBuyerRequirementStatus:', e);
    }
  }
  const found = store.buyerRequirements.find((r) => r.id === id);
  if (found) {
    found.status = status;
    return found;
  }
  return null;
}

// Seller Products Repository Operations
export async function getAllSellerProducts(): Promise<SellerProductRecord[]> {
  if (isConnected && pool) {
    try {
      const [rows]: any = await pool.query('SELECT * FROM seller_products ORDER BY created_at DESC');
      return (rows as any[]).map((r) => ({
        ...r,
        target_crop_ids: typeof r.target_crop_ids === 'string' ? JSON.parse(r.target_crop_ids) : r.target_crop_ids,
        target_disease_ids: typeof r.target_disease_ids === 'string' ? JSON.parse(r.target_disease_ids) : r.target_disease_ids,
        is_available: Boolean(r.is_available),
      }));
    } catch (e) {
      console.error('MySQL error in getAllSellerProducts:', e);
    }
  }
  return store.sellerProducts;
}

export async function createSellerProduct(prod: SellerProductRecord): Promise<SellerProductRecord> {
  if (isConnected && pool) {
    try {
      await pool.query(
        `INSERT INTO seller_products (
          id, seller_id, seller_name, shop_name, contact_phone, seller_location, product_name,
          chemical_composition, category, target_crop_ids, target_disease_ids, price_per_unit, unit,
          is_available, stock_quantity, dosage_instructions_en, dosage_instructions_te
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          prod.id,
          prod.seller_id,
          prod.seller_name,
          prod.shop_name,
          prod.contact_phone,
          prod.seller_location,
          prod.product_name,
          prod.chemical_composition,
          prod.category,
          JSON.stringify(prod.target_crop_ids || []),
          JSON.stringify(prod.target_disease_ids || []),
          prod.price_per_unit,
          prod.unit,
          prod.is_available ? 1 : 0,
          prod.stock_quantity,
          prod.dosage_instructions_en || null,
          prod.dosage_instructions_te || null,
        ]
      );
      return prod;
    } catch (e) {
      console.error('MySQL error in createSellerProduct:', e);
    }
  }
  store.sellerProducts.unshift(prod);
  return prod;
}

export async function updateSellerProduct(id: string, updates: Partial<SellerProductRecord>): Promise<SellerProductRecord | null> {
  if (isConnected && pool) {
    try {
      const fields: string[] = [];
      const values: any[] = [];
      for (const [key, val] of Object.entries(updates)) {
        if (key === 'id') continue;
        fields.push(`\`${key}\` = ?`);
        values.push(Array.isArray(val) ? JSON.stringify(val) : (typeof val === 'boolean' ? (val ? 1 : 0) : val));
      }
      values.push(id);
      if (fields.length > 0) {
        await pool.query(`UPDATE seller_products SET ${fields.join(', ')} WHERE id = ?`, values);
      }
      const [rows]: any = await pool.query('SELECT * FROM seller_products WHERE id = ? LIMIT 1', [id]);
      if (rows && rows.length > 0) {
        const r = rows[0];
        return {
          ...r,
          target_crop_ids: typeof r.target_crop_ids === 'string' ? JSON.parse(r.target_crop_ids) : r.target_crop_ids,
          target_disease_ids: typeof r.target_disease_ids === 'string' ? JSON.parse(r.target_disease_ids) : r.target_disease_ids,
          is_available: Boolean(r.is_available),
        };
      }
    } catch (e) {
      console.error('MySQL error in updateSellerProduct:', e);
    }
  }
  const found = store.sellerProducts.find((p) => p.id === id);
  if (found) {
    Object.assign(found, updates);
    return found;
  }
  return null;
}

// Deals Repository Operations
export async function getAllDeals(): Promise<DealRecord[]> {
  if (isConnected && pool) {
    try {
      const [rows]: any = await pool.query('SELECT * FROM sell_offer_deals ORDER BY created_at DESC');
      return rows as DealRecord[];
    } catch (e) {
      console.error('MySQL error in getAllDeals:', e);
    }
  }
  return store.deals;
}

export async function createDeal(deal: DealRecord): Promise<DealRecord> {
  if (isConnected && pool) {
    try {
      await pool.query(
        `INSERT INTO sell_offer_deals (
          id, requirement_id, crop_name, variety, offered_price_per_quintal, quantity_quintals,
          total_deal_value, farmer_name, farmer_phone, farmer_location, harvest_date, buyer_company, buyer_phone, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          deal.id,
          deal.requirement_id,
          deal.crop_name,
          deal.variety,
          deal.offered_price_per_quintal,
          deal.quantity_quintals,
          deal.total_deal_value,
          deal.farmer_name,
          deal.farmer_phone,
          deal.farmer_location,
          deal.harvest_date,
          deal.buyer_company,
          deal.buyer_phone,
          deal.status,
        ]
      );
      return deal;
    } catch (e) {
      console.error('MySQL error in createDeal:', e);
    }
  }
  store.deals.unshift(deal);
  return deal;
}

export async function updateDealStatus(id: string, status: DealRecord['status']): Promise<DealRecord | null> {
  if (isConnected && pool) {
    try {
      await pool.query('UPDATE sell_offer_deals SET status = ? WHERE id = ?', [status, id]);
      const [rows]: any = await pool.query('SELECT * FROM sell_offer_deals WHERE id = ? LIMIT 1', [id]);
      if (rows && rows.length > 0) return rows[0] as DealRecord;
    } catch (e) {
      console.error('MySQL error in updateDealStatus:', e);
    }
  }
  const found = store.deals.find((d) => d.id === id);
  if (found) {
    found.status = status;
    return found;
  }
  return null;
}

export async function clearAllBuyerRequirements(): Promise<void> {
  if (isConnected && pool) {
    try {
      await pool.query('DELETE FROM buyer_requirements');
    } catch (e) {
      console.error('MySQL error in clearAllBuyerRequirements:', e);
    }
  }
  store.buyerRequirements = [];
}

export async function deleteBuyerRequirement(id: string): Promise<boolean> {
  if (isConnected && pool) {
    try {
      const [result]: any = await pool.query('DELETE FROM buyer_requirements WHERE id = ?', [id]);
      return result && result.affectedRows > 0;
    } catch (e) {
      console.error('MySQL error in deleteBuyerRequirement:', e);
      return false;
    }
  }
  const idx = store.buyerRequirements.findIndex((r) => r.id === id);
  if (idx !== -1) {
    store.buyerRequirements.splice(idx, 1);
    return true;
  }
  return false;
}

export async function deleteSellerProduct(id: string): Promise<boolean> {
  if (isConnected && pool) {
    try {
      const [result]: any = await pool.query('DELETE FROM seller_products WHERE id = ?', [id]);
      return result && result.affectedRows > 0;
    } catch (e) {
      console.error('MySQL error in deleteSellerProduct:', e);
      return false;
    }
  }
  const idx = store.sellerProducts.findIndex((p) => p.id === id);
  if (idx !== -1) {
    store.sellerProducts.splice(idx, 1);
    return true;
  }
  return false;
}

// Farmer Crop Listings Operations
export async function getAllFarmerCrops(): Promise<FarmerCropListingRecord[]> {
  if (isConnected && pool) {
    try {
      const [rows]: any = await pool.query('SELECT * FROM farmer_crop_listings ORDER BY created_at DESC');
      return rows as FarmerCropListingRecord[];
    } catch (e) {
      console.error('MySQL error in getAllFarmerCrops:', e);
    }
  }
  return store.farmerCrops;
}

export async function createFarmerCropListing(listing: FarmerCropListingRecord): Promise<FarmerCropListingRecord> {
  if (isConnected && pool) {
    try {
      await pool.query(
        `INSERT INTO farmer_crop_listings (
          id, farmer_id, farmer_name, farmer_phone, farmer_location,
          crop_id, crop_name_en, crop_name_te, variety_name,
          quantity_quintals, expected_price_per_quintal, harvest_readiness,
          quality_notes, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          listing.id,
          listing.farmer_id,
          listing.farmer_name,
          listing.farmer_phone,
          listing.farmer_location,
          listing.crop_id,
          listing.crop_name_en,
          listing.crop_name_te,
          listing.variety_name,
          listing.quantity_quintals,
          listing.expected_price_per_quintal,
          listing.harvest_readiness,
          listing.quality_notes || null,
          listing.status,
        ]
      );
      return listing;
    } catch (e) {
      console.error('MySQL error in createFarmerCropListing:', e);
    }
  }
  store.farmerCrops.unshift(listing);
  return listing;
}

export async function updateFarmerCropStatus(
  id: string,
  status: 'active' | 'sold' | 'cancelled'
): Promise<FarmerCropListingRecord | null> {
  if (isConnected && pool) {
    try {
      await pool.query('UPDATE farmer_crop_listings SET status = ? WHERE id = ?', [status, id]);
      const [rows]: any = await pool.query('SELECT * FROM farmer_crop_listings WHERE id = ? LIMIT 1', [id]);
      if (rows && rows.length > 0) return rows[0] as FarmerCropListingRecord;
    } catch (e) {
      console.error('MySQL error in updateFarmerCropStatus:', e);
    }
  }
  const found = store.farmerCrops.find((c) => c.id === id);
  if (found) {
    found.status = status;
    return found;
  }
  return null;
}

export async function deleteFarmerCropListing(id: string): Promise<boolean> {
  if (isConnected && pool) {
    try {
      const [result]: any = await pool.query('DELETE FROM farmer_crop_listings WHERE id = ?', [id]);
      return result && result.affectedRows > 0;
    } catch (e) {
      console.error('MySQL error in deleteFarmerCropListing:', e);
      return false;
    }
  }
  const idx = store.farmerCrops.findIndex((c) => c.id === id);
  if (idx !== -1) {
    store.farmerCrops.splice(idx, 1);
    return true;
  }
  return false;
}

// ---------------------------------------------------------------------------
// ADMIN CROPS REPOSITORY OPERATIONS
// ---------------------------------------------------------------------------
export async function getAllAdminCrops(): Promise<AdminCropRecord[]> {
  if (isConnected && pool) {
    try {
      const [rows]: any = await pool.query('SELECT * FROM admin_crops ORDER BY created_at DESC');
      return (rows || []) as AdminCropRecord[];
    } catch (e) {
      console.error('MySQL error in getAllAdminCrops:', e);
    }
  }
  return store.adminCrops;
}

export async function createAdminCrop(crop: AdminCropRecord): Promise<AdminCropRecord> {
  if (isConnected && pool) {
    try {
      await pool.query(
        `INSERT INTO admin_crops (
          id, name_en, name_te, category, variety_name, district, market_rate_per_quintal, icon
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          crop.id,
          crop.name_en,
          crop.name_te,
          crop.category,
          crop.variety_name,
          crop.district,
          crop.market_rate_per_quintal,
          crop.icon || '🌾',
        ]
      );
      return crop;
    } catch (e) {
      console.error('MySQL error in createAdminCrop:', e);
    }
  }
  store.adminCrops.unshift(crop);
  return crop;
}

export async function updateAdminCrop(
  id: string,
  updates: Partial<AdminCropRecord>
): Promise<AdminCropRecord | null> {
  if (isConnected && pool) {
    try {
      const fields: string[] = [];
      const values: any[] = [];
      if (updates.market_rate_per_quintal !== undefined) {
        fields.push('market_rate_per_quintal = ?');
        values.push(updates.market_rate_per_quintal);
      }
      if (updates.variety_name !== undefined) {
        fields.push('variety_name = ?');
        values.push(updates.variety_name);
      }
      if (updates.district !== undefined) {
        fields.push('district = ?');
        values.push(updates.district);
      }
      if (updates.name_en !== undefined) {
        fields.push('name_en = ?');
        values.push(updates.name_en);
      }
      if (updates.name_te !== undefined) {
        fields.push('name_te = ?');
        values.push(updates.name_te);
      }
      if (fields.length > 0) {
        values.push(id);
        await pool.query(`UPDATE admin_crops SET ${fields.join(', ')} WHERE id = ?`, values);
      }
      const [rows]: any = await pool.query('SELECT * FROM admin_crops WHERE id = ? LIMIT 1', [id]);
      if (rows && rows.length > 0) return rows[0] as AdminCropRecord;
    } catch (e) {
      console.error('MySQL error in updateAdminCrop:', e);
    }
  }
  const found = store.adminCrops.find((c) => c.id === id);
  if (found) {
    Object.assign(found, updates);
    return found;
  }
  return null;
}

export async function deleteAdminCrop(id: string): Promise<boolean> {
  if (isConnected && pool) {
    try {
      const [result]: any = await pool.query('DELETE FROM admin_crops WHERE id = ?', [id]);
      return result && result.affectedRows > 0;
    } catch (e) {
      console.error('MySQL error in deleteAdminCrop:', e);
      return false;
    }
  }
  const idx = store.adminCrops.findIndex((c) => c.id === id);
  if (idx !== -1) {
    store.adminCrops.splice(idx, 1);
    return true;
  }
  return false;
}

export async function deleteDeal(id: string): Promise<boolean> {
  if (isConnected && pool) {
    try {
      const [result]: any = await pool.query('DELETE FROM sell_offer_deals WHERE id = ?', [id]);
      return result && result.affectedRows > 0;
    } catch (e) {
      console.error('MySQL error in deleteDeal:', e);
      return false;
    }
  }
  const idx = store.deals.findIndex((d) => d.id === id);
  if (idx !== -1) {
    store.deals.splice(idx, 1);
    return true;
  }
  return false;
}

export async function deleteUserRecord(id: string): Promise<boolean> {
  if (isConnected && pool) {
    try {
      const [result]: any = await pool.query('DELETE FROM users WHERE id = ?', [id]);
      return result && result.affectedRows > 0;
    } catch (e) {
      console.error('MySQL error in deleteUserRecord:', e);
      return false;
    }
  }
  const idx = store.users.findIndex((u) => u.id === id);
  if (idx !== -1) {
    store.users.splice(idx, 1);
    return true;
  }
  return false;
}

