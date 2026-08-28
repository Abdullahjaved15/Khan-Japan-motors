# Khan Japan Motors (Sahiwal, Punjab, Pakistan) 🏎️

> **Full MERN Stack Automotive Platform** with Firebase Authentication, Cloudinary Multi-Media Storage, Secret Triple-Click Admin Control Room, and Pakistani Market Localization (PKR Lacs/Crore formatting, WhatsApp integration, Japanese Auction Sheet verification).

---

## 🌟 Key Features

### 👤 Customer Experience
- **Unrestricted Inventory Browsing:** Dynamic filtering by Make (Toyota, Honda, Suzuki, etc.), Fuel/Powertrain (Hybrid, Petrol, EV), Price range, Transmission, Body type, and Availability.
- **Visual "SOLD" Banners:** Sold vehicles remain in the catalog with a prominent diagonal **"SOLD"** ribbon and disabled CTAs, demonstrating the showroom's real-world sales track record.
- **Detailed Specifications & Document Previews:** High-resolution photo gallery, detailed specs sheet (Engine cc, Grade 4.5/5.0, Transmission, Chassis), verified Japanese auction sheets, and locked private documents.
- **Zero-Friction Inquiries:** One-click WhatsApp chat pre-populated with car details (`+92 304 6638500`) and instant guest message form.
- **Purchase Deal Flow:** Secure buyer login/signup via **Firebase Auth** (Email/Password & Google) to **"Start a Deal / Reserve This Car"**, submit offer prices, and track status in the **Customer Dashboard**.

### 🛡️ Secret Admin Control Room (`/portal-x7q`)
- **Hidden Entry Point:** Triple-click the dealership logo in the navigation bar within 2 seconds to unlock the passcode gateway.
- **Inventory Management:** Full CRUD on car listings with step-by-step specs, Cloudinary multi-image upload with cover photo selection, and document uploads with public/private visibility toggles.
- **Leads & Deals Pipeline:** Real-time customer lead management (`New` → `Contacted` → `Negotiating` → `Won` / `Lost`) with internal notes and direct WhatsApp outreach.
- **"Mark as Sold" Workflow:** Finalize deals and mark cars as SOLD, which automatically updates public badges and logs a `SaleHistory` record.
- **Sales History Ledger:** Searchable sales ledger with total revenue, average sale price, and one-click **CSV export**.
- **Customer CRM:** Interaction history, buyer profiles, and purchase timeline.

---

## 🛠️ Tech Stack & Configurations

- **Frontend:** React 18 + Vite + Tailwind CSS + Lucide React + Framer Motion (Ready for Vercel)
- **Backend:** Node.js + Express.js + Mongoose (Ready for Render)
- **Database:** MongoDB Atlas
- **Authentication:** Firebase Client & Admin SDK (`khanjapanmotors.firebaseapp.com`)
- **Media Engine:** Cloudinary (`cloud_name: f6dgdlli`)

---

## 🚀 Running Locally

### 1. Backend Server
```bash
cd backend
npm install
npm run seed     # Seeds realistic Japanese vehicles (Prado, Prius, Vezel, Alto, Aqua, etc.)
npm start        # Starts Express API on http://localhost:5000
```

### 2. Frontend Application
```bash
cd frontend
npm install
npm run dev      # Runs Vite dev server on http://localhost:5173
```

---

## 🔐 Secret Admin Access

- **Trigger:** Triple-click the **Khan Japan Motors** logo on the top navigation bar.
- **Default Passcode:** `khanjapan_admin_passcode_sahiwal`
- **Alternative Direct Route:** `/portal-x7q`

---

## 🌐 Production Deployment Guide

### Deploying Frontend to Vercel:
1. Connect your Git repository to **Vercel**.
2. Set **Root Directory** to `frontend`.
3. Set **Environment Variables**:
   - `VITE_API_URL`: URL of your deployed Render backend (e.g. `https://khan-japan-motors-api.onrender.com/api`)
4. Vercel will automatically read `frontend/vercel.json` for seamless client-side routing.

### Deploying Backend to Render:
1. Create a **New Web Service** on **Render**.
2. Set **Root Directory** to `backend`.
3. Set **Build Command** to `npm install`.
4. Set **Start Command** to `node src/server.js`.
5. Add the following **Environment Variables** in Render:
   - `NODE_ENV`: `production`
   - `PORT`: `10000`
   - `MONGO_URI`: `mongodb+srv://khanjapanmotors77_db_user:0HFFNUKci78DWsN1@cluster0.wkouggl.mongodb.net/khan_japan_motors?retryWrites=true&w=majority`
   - `CLOUDINARY_CLOUD_NAME`: `f6dgdlli`
   - `CLOUDINARY_API_KEY`: `996511579651126`
   - `CLOUDINARY_API_SECRET`: `IxSAs0rsZASt5hMSdQ50KEWgXPI`
   - `FIREBASE_PROJECT_ID`: `khanjapanmotors`
   - `JWT_SECRET`: `khan_japan_motors_super_secret_jwt_key_2026`
   - `ADMIN_SECRET_KEY`: `khanjapan_admin_passcode_sahiwal`
   - `CLIENT_URL`: Your Vercel frontend URL (e.g. `https://khan-japan-motors.vercel.app`)
