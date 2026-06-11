# EcoTrack AI – Carbon Footprint Awareness & Sustainability Platform

EcoTrack AI is a premium, production-ready React web application designed to help individuals calculate, visualize, and systematically reduce their daily carbon footprint. 

The application utilizes a **glassmorphism forest-green dark design theme** with responsive components, dynamic Chart.js charts, local storage persistence, and an intelligent rule-based AI recommendation system.

---

## 🚀 Key Features

1. **Modern Responsive Landing Page**: 
   - Floating glassmorphism navigation.
   - Hero section with interactive CTA buttons.
   - Comprehensive feature highlights and carbon awareness impact statistics.

2. **Real-time Carbon Footprint Calculator**:
   - Dual-input layout featuring both range sliders and direct number fields.
   - Interactive info icons explaining the CO₂ impact of transport and energy.
   - Real-time live updating emission charts as you adjust values.

3. **Gamified Eco Score System**:
   - Scores graded from 0 to 100 based on standard global emission thresholds.
   - Dynamic, color-coded circular gauges and descriptive badge levels:
     - **80–100**: Green Hero 🟢
     - **60–79**: Eco Friendly 🟢
     - **40–59**: Moderate 🟡
     - **Below 40**: High Impact 🔴

4. **Analytics Dashboard**:
   - **Pie Chart**: Visual distribution of transport vs. aviation vs. electricity emissions.
   - **Bar Chart**: Direct comparison of user emissions against global average (4.7t) and climate goals (2.0t).
   - **Line Chart**: Trendline visualization tracking carbon progress over time (utilizes `localStorage`).
   - **History Logging Panel**: Manual logs to record and save monthly configurations.

5. **AI Sustainability Advisor**:
   - Custom rules-based intelligence analysis.
   - Generates personalized, high-priority, and actionable recommendations based on the user's highest emission category.
   - Interactive science modal explaining the chemistry behind the carbon reduction tasks.

6. **Daily Eco Challenges**:
   - Weekly carbon saving tasks (cycling to work, turning off standby appliances, plant-based diet, etc.).
   - Gamified progress bar tracking checked tasks.
   - Earn virtual "Eco-Credits" and unlock completed status badges.

---

## 🛠️ Tech Stack & Libraries

- **Frontend Core**: React.js (v19)
- **Styling**: Tailwind CSS (v3) + PostCSS
- **Visualization Charts**: Chart.js + `react-chartjs-2`
- **Icons**: Lucide React
- **Build System**: Vite
- **Deployment**: Vercel

---

## 📁 Directory Structure

```text
ecotrack-ai/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Calculator.jsx
│   │   ├── Dashboard.jsx
│   │   ├── AIAdvisor.jsx
│   │   └── Challenges.jsx
│   ├── pages/
│   │   └── LandingPage.jsx
│   ├── utils/
│   │   └── calculatorHelper.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── vercel.json
└── README.md
```

---

## 🧮 Emission Coefficient References

The math behind the calculations operates on the following standard coefficients:

- **Car Travel**: `0.170 kg CO₂ per km` (Average single-occupant passenger petrol/diesel vehicle)
- **Bike Travel**: `0.000 kg CO₂ per km` (Zero emissions cycling)
- **Bus Travel**: `0.050 kg CO₂ per km` (Public diesel/gas transit passenger average)
- **Electricity**: `0.500 kg CO₂ per kWh` (Global grid electrical energy average)
- **Flights**: `500.000 kg CO₂ per flight` (Standard short/medium-haul flight average)

---

## 💻 Local Development Setup

Follow these steps to run the application locally on your computer:

### 1. Navigate to Project Folder
Open your terminal inside the main workspace and change directory to the React app folder:
```bash
cd ecotrack-ai
```

### 2. Install Dependencies
Install all package requirements, including React, Chart.js, and Tailwind CSS:
```bash
npm install
```

### 3. Run Development Server
Boot up the local dev server:
```bash
npm run dev
```
Once started, the terminal will show a local URL, typically: `http://localhost:5173`. Open it in your web browser.

### 4. Build for Production
To compile and optimize the files for production deployment:
```bash
npm run build
```
This generates a production folder named `dist/` containing highly-compressed static HTML, CSS, and JS assets.

---

## ☁️ Vercel Deployment Guide

EcoTrack AI is structured to be Vercel-ready:

### Option A: Deployment via Vercel GitHub Integration (Recommended)
1. Push this project repository to your **GitHub** account.
2. Log in to your account at [Vercel](https://vercel.com).
3. Click **Add New** -> **Project**.
4. Import your GitHub repository.
5. In the configuration step:
   - **Root Directory**: Select `ecotrack-ai`.
   - **Framework Preset**: Select `Vite` (it will auto-detect).
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Click **Deploy**. Vercel will build and provide a production live domain.

### Option B: Deployment via Vercel CLI
If you have Vercel CLI installed locally:
1. Open terminal in the `ecotrack-ai` folder:
   ```bash
   cd ecotrack-ai
   ```
2. Run the login command if you haven't already:
   ```bash
   npx vercel login
   ```
3. Initialize the deployment:
   ```bash
   npx vercel
   ```
4. Follow the prompt settings (Link to existing project: No, Project Name: ecotrack-ai, Directory: `./`).
5. Deploy to production:
   ```bash
   npx vercel --prod
   ```
