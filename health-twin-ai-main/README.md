# AI Health Twin - Digital Bio-Simulation Platform

Welcome to the **AI Health Twin** repository! This platform serves as a next-generation "Digital Bio-Twin," predicting the onset risks of critical conditions (Type II Diabetes, PCOS, Thyroid Imbalance) over longitudinal trajectories using advanced Machine Learning models integrated with a beautiful, high-performance UI.

## 🚀 Key Features

*   **Vite + React.js Architecture**: Lightning-fast, fully responsive user interface utilizing the latest glassmorphism design trends and robust Tailwind CSS styling.
*   **Explainable AI (XAI) Engine**: We don't just output a "black-box" risk score. The dashboard seamlessly interfaces with SHAP (SHapley Additive exPlanations) values returned from the backend to construct an **AI Feature Importance Profile**, highlighting exactly *why* the neural models made their specific prediction.
*   **Empirical History Tracking Matrix**: A true longitudinal timeline mapping allows users to track their bio-marker progression over time, reflecting their simulated health journeys directly on the dashboard.
*   **Generative AI Diagnostics**: Advanced contextual evaluation engine returning conversational medical diagnosis contexts, driven directly by continuous risk stratification grids.
*   **Interactive Simulation**: Adjust sleep, target BMI, and activity variables dynamically through the HUD to instantly run backend re-predictions, showing exactly how lifestyle factors mitigate projected risk profiles.

## 🛠 Tech Stack
- **Frontend**: React 19, Vite, TailwindCSS (v4), Chart.js, Lucide-React
- **Backend Infrastructure (External)**: FastAPI, Python, Scikit-Learn (Random Forest model pipelines), SQLite/PostgreSQL, SHAP Explainer

## 📦 Getting Started

### Prerequisites
Make sure you have Node.js (v18+) installed. This repository assumes you have the **FastAPI Backend** running simultaneously on `localhost:8000`.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/keshavhacker1609/health-twin-frontend.git
   cd health-twin-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Access the platform:**
   Navigate to `http://localhost:5173` in your web browser. Ensure the FastAPI backend is active so that predictions, SHAP computations, and historical caching can execute correctly over the network.

## ⚕️ Disclaimer
*This project is an AI prototype for hackathons/demonstrations and relies on trained dataset models. It is not intended as certified medical advice.*
