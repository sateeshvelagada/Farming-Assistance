-- Farming Assistance Platform - Local Database Schema Definition
-- Engine: PostgreSQL / MySQL Local Server

CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    user_role VARCHAR(20) NOT NULL CHECK (user_role IN ('farmer', 'buyer', 'seller')),
    district VARCHAR(100) NOT NULL,
    business_name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS buyer_requirements (
    id VARCHAR(64) PRIMARY KEY,
    buyer_id VARCHAR(64) REFERENCES users(id) ON DELETE CASCADE,
    crop_id VARCHAR(50) NOT NULL,
    crop_name_en VARCHAR(100) NOT NULL,
    crop_name_te VARCHAR(100) NOT NULL,
    variety_name VARCHAR(150) NOT NULL,
    offered_price_per_quintal DECIMAL(10, 2) NOT NULL,
    required_quantity_quintals INT NOT NULL,
    procurement_district VARCHAR(100) NOT NULL,
    quality_specs TEXT,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'fulfilled', 'paused')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS seller_products (
    id VARCHAR(64) PRIMARY KEY,
    seller_id VARCHAR(64) REFERENCES users(id) ON DELETE CASCADE,
    product_name VARCHAR(255) NOT NULL,
    chemical_composition VARCHAR(255),
    category VARCHAR(50) NOT NULL,
    target_crop_id VARCHAR(50) NOT NULL,
    target_disease_id VARCHAR(50),
    price_per_unit DECIMAL(10, 2) NOT NULL,
    unit VARCHAR(20) NOT NULL,
    is_available BOOLEAN DEFAULT TRUE,
    stock_quantity INT DEFAULT 0,
    dosage_instructions TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
