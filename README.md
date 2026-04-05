# 💰 FinTrack — Financial Dashboard

A production-grade financial tracking dashboard built with **React 18**, **Recharts**, and **Tailwind CSS**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

---

## ✨ Features

### Dashboard Overview
- **4 Summary Cards** — Total Balance, Income, Expenses, Savings Rate
- **Area Chart** — Monthly cash flow (income vs expenses over 6 months)
- **Donut Chart** — Spending breakdown by category
- **Recent Transactions** — Quick preview with link to full list

### Transactions
- Full transaction list with emoji category icons
- **Live search** — filter by description or category name
- **Filter panel** — by type (income/expense), category, and sort order
- **Add transaction** (Admin only) — modal with type toggle, validation
- **Delete transaction** (Admin only) — with confirmation step
- Empty state handling

### Insights
- **KPI Cards** — Top spending category, best month, tightest month, savings rate
- **Bar Chart** — Monthly net savings (green = positive, red = negative)
- **Category breakdown** — progress bars with percentage and amount
- **Financial summary** — totals, averages, savings rate
- **Smart advice** — personalised tip based on your savings rate

### Role-Based UI
| Feature              | Admin | Viewer |
|----------------------|:-----:|:------:|
| View all data        |  ✅   |   ✅   |
| Add transactions     |  ✅   |   ❌   |
| Delete transactions  |  ✅   |   ❌   |
| Export CSV           |  ✅   |   ✅   |
| Switch role          |  ✅   |   ✅   |

Switch roles with the **Viewer / Admin toggle** in the top header.

### Other
- 🌙 **Dark mode** — full dark theme, toggle in sidebar
- 💾 **LocalStorage persistence** — transactions survive page refresh
- 📥 **CSV export** — download all transactions with one click
- ↺ **Reset** — restore demo data via sidebar button
- 📱 **Responsive** — mobile-first, works on all screen sizes
- ✨ **Animations** — staggered card entrance, smooth transitions

---

## 🗂 Project Structure

```
src/
├── components/
│   ├── Dashboard/
│   │   ├── Dashboard.jsx         # Main dashboard page
│   │   ├── SummaryCards.jsx      # 4 KPI stat cards
│   │   ├── BalanceTrend.jsx      # Area chart
│   │   └── SpendingBreakdown.jsx # Donut chart + legend
│   ├── Transactions/
│   │   ├── Transactions.jsx      # Transactions page + filters
│   │   ├── TransactionRow.jsx    # Single row component
│   │   └── AddTransactionModal.jsx
│   ├── Insights/
│   │   └── Insights.jsx          # Insights + charts
│   └── Layout/
│       ├── Sidebar.jsx
│       └── Header.jsx
├── context/
│   └── AppContext.jsx            # Global state (Context API)
├── data/
│   └── mockData.js               # 72 demo transactions + helpers
├── hooks/
│   └── useLocalStorage.js
├── utils/
│   └── formatters.js             # Currency + date formatters
└── styles/
    └── globals.css               # Tailwind + custom classes
```

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool |
| Tailwind CSS | Utility styling |
| Recharts | Data visualisation |
| Lucide React | Icons |
| Context API | State management |
| localStorage | Data persistence |

---

## 📦 Build for Production

```bash
npm run build
npm run preview
```
