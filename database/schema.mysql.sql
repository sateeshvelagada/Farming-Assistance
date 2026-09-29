-- Farming Assistance Platform - MySQL Database Schema
-- Compatible with MySQL 5.7+ / 8.0+

CREATE DATABASE IF NOT EXISTS `farming_assistance` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `farming_assistance`;

-- 1. Users Table (Farmers, Buyers, Fertilizer Sellers)
CREATE TABLE IF NOT EXISTS `users` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(20) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `user_role` ENUM('farmer', 'buyer', 'seller') NOT NULL,
  `district` VARCHAR(100) NOT NULL,
  `business_name` VARCHAR(255) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_phone` (`phone`),
  INDEX `idx_role` (`user_role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Buyer Requirements (Procurement demands posted by buyers)
CREATE TABLE IF NOT EXISTS `buyer_requirements` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `buyer_id` VARCHAR(64) NOT NULL,
  `buyer_name` VARCHAR(255) NOT NULL,
  `buyer_phone` VARCHAR(20) NOT NULL,
  `company_name` VARCHAR(255) NOT NULL,
  `crop_id` VARCHAR(64) NOT NULL,
  `crop_name_en` VARCHAR(100) NOT NULL,
  `crop_name_te` VARCHAR(100) NOT NULL,
  `variety_name` VARCHAR(150) NOT NULL,
  `offered_price_per_quintal` DECIMAL(10,2) NOT NULL,
  `required_quantity_quintals` INT NOT NULL,
  `procurement_district` VARCHAR(100) NOT NULL,
  `quality_specs` TEXT DEFAULT NULL,
  `status` ENUM('active', 'fulfilled', 'paused') DEFAULT 'active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_crop_id` (`crop_id`),
  INDEX `idx_procurement_district` (`procurement_district`),
  INDEX `idx_status` (`status`),
  CONSTRAINT `fk_buyer_req_user` FOREIGN KEY (`buyer_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Seller Products (Fertilizers, pesticides, organic boosters)
CREATE TABLE IF NOT EXISTS `seller_products` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `seller_id` VARCHAR(64) NOT NULL,
  `seller_name` VARCHAR(255) NOT NULL,
  `shop_name` VARCHAR(255) NOT NULL,
  `contact_phone` VARCHAR(20) NOT NULL,
  `seller_location` VARCHAR(150) NOT NULL,
  `product_name` VARCHAR(255) NOT NULL,
  `chemical_composition` VARCHAR(255) NOT NULL,
  `category` ENUM('fungicide', 'pesticide', 'bio_fertilizer', 'micronutrient', 'soil_booster') NOT NULL,
  `target_crop_ids` JSON NOT NULL,
  `target_disease_ids` JSON NOT NULL,
  `price_per_unit` DECIMAL(10,2) NOT NULL,
  `unit` ENUM('kg', 'liter', 'pack', 'bottle') NOT NULL,
  `is_available` TINYINT(1) DEFAULT 1,
  `stock_quantity` INT DEFAULT 0,
  `dosage_instructions_en` TEXT DEFAULT NULL,
  `dosage_instructions_te` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_seller_id` (`seller_id`),
  INDEX `idx_category` (`category`),
  INDEX `idx_is_available` (`is_available`),
  CONSTRAINT `fk_seller_prod_user` FOREIGN KEY (`seller_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Farmer Sell Deals (Offers made by farmers to buyer requirements)
CREATE TABLE IF NOT EXISTS `sell_offer_deals` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `requirement_id` VARCHAR(64) NOT NULL,
  `crop_name` VARCHAR(100) NOT NULL,
  `variety` VARCHAR(150) NOT NULL,
  `offered_price_per_quintal` DECIMAL(10,2) NOT NULL,
  `quantity_quintals` INT NOT NULL,
  `total_deal_value` DECIMAL(12,2) NOT NULL,
  `farmer_name` VARCHAR(255) NOT NULL,
  `farmer_phone` VARCHAR(20) NOT NULL,
  `farmer_location` VARCHAR(150) NOT NULL,
  `harvest_date` VARCHAR(50) NOT NULL,
  `buyer_company` VARCHAR(255) NOT NULL,
  `buyer_phone` VARCHAR(20) NOT NULL,
  `status` ENUM('deal_confirmed', 'under_verification', 'payment_pending', 'completed') DEFAULT 'under_verification',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_farmer_phone` (`farmer_phone`),
  INDEX `idx_requirement_id` (`requirement_id`),
  INDEX `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Farmer Crop Listings (Direct crop sell postings)
CREATE TABLE IF NOT EXISTS `farmer_crop_listings` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `farmer_id` VARCHAR(64) NOT NULL,
  `farmer_name` VARCHAR(255) NOT NULL,
  `farmer_phone` VARCHAR(20) NOT NULL,
  `farmer_location` VARCHAR(150) NOT NULL,
  `crop_id` VARCHAR(64) NOT NULL,
  `crop_name_en` VARCHAR(100) NOT NULL,
  `crop_name_te` VARCHAR(100) NOT NULL,
  `variety_name` VARCHAR(150) NOT NULL,
  `quantity_quintals` INT NOT NULL,
  `expected_price_per_quintal` DECIMAL(10,2) NOT NULL,
  `harvest_readiness` VARCHAR(100) NOT NULL,
  `quality_notes` TEXT DEFAULT NULL,
  `status` ENUM('active', 'sold', 'cancelled') DEFAULT 'active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_farmer_phone` (`farmer_phone`),
  INDEX `idx_crop_id` (`crop_id`),
  INDEX `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =========================================================================
-- HELPFUL SQL QUERIES TO VIEW DATA IN YOUR LOCAL MYSQL:
-- =========================================================================
-- 1. View all registered real users:
--    SELECT id, name, phone, user_role, district, business_name, created_at FROM users;
--
-- 2. View user details by phone:
--    SELECT * FROM users WHERE phone = 'YOUR_PHONE_NUMBER';
--
-- 3. View real buyer requirements:
--    SELECT * FROM buyer_requirements;
--
-- 4. View real agro products:
--    SELECT * FROM seller_products;
--
-- 5. View real deals:
--    SELECT * FROM sell_offer_deals;

