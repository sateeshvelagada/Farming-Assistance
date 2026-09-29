# Farming Assistance Platform (వ్యవసాయ సహాయ వేదిక)

An agricultural assistance and direct connection platform for **Farmers, Crop Buyers, and Fertilizer Sellers**.

## Features

- **Multi-Language System (English & Telugu - తెలుగు)**: Complete localization coverage across landing pages, dashboards, forms, guidance steps, and alerts.
- **Area-Based Crop Suggestions**: District-based crop recommendations (Guntur, Krishna, East Godavari, Kurnool, Anantapur, Warangal, etc.).
- **Buyer-Demanded Varieties & Live Prices**: Farmers discover which crop varieties buyers are actively buying and compare prices per quintal.
- **Complete 12-Step Cultivation Guidance**: Step-by-step manuals covering land prep, seed selection, seed treatment, sowing, irrigation, fertilizer management, weed control, crop growth, disease control, pest management, harvesting, and post-harvest storage.
- **Disease & Fertilizer Linkage**: Select crop diseases to view symptoms, preventive controls, and in-stock remedy products from local sellers.
- **Crop Buyer Portal**: Post purchasing requirements, target prices, required quantities, and procurement districts.
- **Fertilizer Seller Portal**: List fertilizers and bio-products linked to crop diseases, manage live stock availability, and toggle in-stock status.

## Directory Structure

```text
farming-assistance/
│
├── client/                 # Frontend React + TypeScript + Vite + Tailwind CSS application
│   ├── src/
│   │   ├── components/     # Navbar, Footer, SellCropFeature, NotificationDropdown, Estimator
│   │   ├── data/           # Reference crop, disease, weather, and guidance datasets
│   │   ├── i18n/           # English and Telugu (తెలుగు) full localization & LanguageContext
│   │   ├── pages/          # LandingPage, LoginPage, RegisterPage, DashboardPage, FarmingGuide, Disease
│   │   ├── types/          # Full TypeScript interface definitions
│   │   ├── App.tsx         # Unified routing, state synchronization & auth gating
│   │   └── main.tsx
│
├── server/                 # Express backend REST API service
│   ├── db.ts               # MySQL integration with resilient in-memory fallback
│   ├── routes.ts           # Complete REST APIs for auth, crops, buyers, sellers, deals
│   ├── mysql.config.json   # Local MySQL database connection credentials
│   └── index.ts            # Express server mounting Vite in dev & serving static in prod
│
├── database/               # Local MySQL database schemas & scripts
│   ├── schema.mysql.sql    # Complete production MySQL schema with indices and foreign keys
│   ├── schema.sql          # Standard SQL schema definition
│   └── README.md
│
├── .gitignore
├── package.json
└── README.md
```

## How to Run Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Database Setup (Optional - MySQL)**:
   - The platform works out-of-the-box with an in-memory data store.
   - To connect your local MySQL server:
     1. Import `database/schema.mysql.sql` into MySQL.
     2. Set your MySQL credentials in `server/mysql.config.json` or `.env`.

3. **Start Full-Stack Server**:
   ```bash
   npm run dev
   ```

4. **Production Build**:
   ```bash
   npm run build
   ```

5. Open `http://localhost:3000` in your browser.
