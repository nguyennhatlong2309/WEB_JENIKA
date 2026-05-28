# ☕ WEB_JENIKA (WEB_CAFE) - Premium Management System

> An elegant, premium, and state-of-the-art Cafe, Inventory, and Sales management platform designed with high-end glassmorphism aesthetics, fluid micro-animations, and advanced workflows.

---

## 🌟 Key Features

### 📊 Modern Tech Dashboard
- **Revenue Analytics:** Up-to-date tracking of daily revenues with interactive comparison charts.
- **Sales Orders Status:** Clear view of pending, processing, completed, or cancelled orders.
- **Device Stock Monitor:** Predictive stock counting with live pulse low stock warnings and immediate reordering shortcuts.
- **Monthly Expenses Tracking:** Interactive insights of spending with user avatar distribution.
- **Quick Action Grid:** Instant access to creating sales orders, adding items, logging expenses, or modifying platform configurations.

### 📦 Premium Inventory Management
- Real-time stock status, device profiles, detailed metadata, and purchase tracking.
- Dedicated flows for tracking high-value products (e.g., iPhone 15 Pro Max, iPad Pro M2, Sony WH-1000XM5, Asus ROG Ally, etc.).

### 💸 Financial & Expense Logging
- Full logging of operational costs, utility expenses, and partner distributions.
- Comprehensive charts plotting weekly revenue performance with beautiful HSL-tailored visual highlights.

---

## 🛠️ Technology Stack

- **Frontend:** Next.js (App Router), TypeScript, Vanilla CSS + TailwindCSS with custom design system variables, Material Symbols (Outlined).
- **Backend:** Ready for future service expansion (located in the `/Backend` directory).
- **Design System:** Advanced glassmorphism, responsive grids, sleek dark-mode harmonious color palettes, and interactive transitions.

---

## 🚀 Getting Started

### 📋 Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### ⚙️ Installation & Setup

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/nguyennhatlong2309/WEB_JENIKA.git
   cd WEB_CAFE
   ```

2. **Setup Frontend:**
   ```bash
   cd Frontend
   npm install
   ```

3. **Run Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to experience the dashboard.

---

## 📂 Project Structure

```
WEB_CAFE/
├── Frontend/           # Next.js Web App with Glassmorphism UI
│   ├── src/            # App routes (inventory, purchases, sales, settings)
│   ├── public/         # Static assets
│   ├── package.json    # Project configurations & dependencies
│   └── ...
├── Backend/            # Future Backend microservices
└── .gitignore          # Global git patterns to keep repo clean & secure
```

---

## 🛡️ Git Configuration
This repository follows clean git workflows:
- **Ignored Files:** Sensitive data (`.env*`), build outputs (`.next/`, `build/`, `dist/`), dependencies (`node_modules/`), and local agent configs (`AGENT.md`, `CLAUDE.md`, `.stitch/`) are automatically ignored via `.gitignore` to protect keys and save repository space.
