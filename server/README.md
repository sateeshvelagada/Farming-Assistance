# Farming Assistance Platform — Backend Service (Reserved)

This directory is reserved for the future **Node.js / Express** backend service.

## Planned Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database Connectivity**: Local PostgreSQL or MySQL connection via Node pg/mysql2 driver or ORM
- **Authentication**: JWT-based phone number & password authentication
- **Endpoints**:
  - `POST /api/auth/register` - User registration (Farmer, Buyer, Seller)
  - `POST /api/auth/login` - User login
  - `GET /api/crops/suggestions?district=Guntur` - Area-based crop recommendations
  - `GET /api/buyer-requirements` - Active buyer requirements & prices
  - `POST /api/buyer-requirements` - Buyer demand creation
  - `GET /api/seller-products` - Seller products and availability
  - `POST /api/seller-products` - Seller inventory addition
