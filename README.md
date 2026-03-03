# Top Down Analysis Checklist

An interactive pre-trade checklist for Forex and Indices traders using Smart Money Concepts. Built to enforce disciplined top-down thinking from Weekly bias all the way down to your 5M entry trigger.

---

## What Is Top Down Analysis?

Top Down Analysis is a multi-timeframe trading methodology where you start on the highest timeframe to determine market direction, then work your way down to find a precise, high-probability entry.

**Core principle: higher timeframes give direction, lower timeframes give precision.**

| Timeframe | Role |
|---|---|
| Weekly | Overall trend and major Draw on Liquidity |
| Daily | Confirms bias and identifies key Point of Interest (POI) |
| H4 | Refines entry area, watches for CHoCH |
| H1 | Confirms reversal and defines entry zone |
| 15M / 5M | Entry trigger |

---

## Features

### Checklist Core
- 6 interactive sections: Weekly, Daily, H4, H1, LTF, Risk Management
- Collapsible timeframe cards for a clean, focused workflow
- Checkbox tracking for every analysis step
- Bias selector on each timeframe (Bullish / Bearish / Wait / Execute)
- Confluence summary panel with live green/red execution signal
- Trade notes section to write your full narrative before entering
- Pair and Date logging fields
- Reset button to clear all checks for a fresh analysis

### Trade Logging and Export
- **Save Trade** — one-click save button that only activates when the checklist is 100% complete
- **Export** — dropdown to export your full trade history as JSON or CSV
- **Trade History** — view all saved trades with quick stat previews and individual delete options
- **localStorage persistence** — trade data survives page refreshes automatically

### Analytics Dashboard
- Total trades counter
- Breakdown by pair/instrument
- Weekday distribution (see which days you trade most)
- Bias frequency patterns (how often you trade long vs short)

### Developer Experience
- Modular architecture with separate folders for `data`, `styles`, `hooks`, and `components`
- Centralized theme system for consistent colors, fonts, and spacing
- `useChecklist` custom hook for all checklist state management
- `useTradeData` custom hook for persistence and export logic

---

## Getting Started

### Prerequisites

- Node.js v16 or higher
- A React project (Vite or Create React App)

### Installation
```bash
git clone repo
cd tda-checklist
npm install
npm run dev
```

### Usage

Import the main app component:
```jsx
import TDAChecklist from './components/tda-checklist';

function App() {
  return <TDAChecklist />;
}
```

---

## The Golden Rule

> A trade only qualifies when at least 3 timeframes are in confluence.
```
Weekly Direction  +  Daily POI  +  H4/H1 CHoCH  =  HIGH PROBABILITY SETUP
```

If all checks are not met — you wait. The checklist enforces this with a live execution signal, and the Save Trade button stays locked until every check is complete.

---

## Project Structure
```
tda-checklist/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ChecklistSection.jsx
│   │   ├── ConfluenceScore.jsx
│   │   ├── TradeNotes.jsx
│   │   ├── SaveTradeButton.jsx
│   │   ├── ExportButton.jsx
│   │   ├── TradeHistory.jsx
│   │   ├── Dashboard.jsx
│   │   └── Footer.jsx
│   ├── hooks/
│   │   ├── useChecklist.js
│   │   └── useTradeData.js
│   ├── data/
│   │   └── checklistData.js
│   ├── styles/
│   │   ├── theme.js
│   │   └── globals.css
│   └── App.jsx
├── public/
├── README.md
└── package.json
```

---

## Architecture Overview

The app follows a modular architecture designed for maintainability and scalability.

**State Management** is handled by two custom hooks. `useChecklist` manages all active checklist state including checked items, biases, pair, date, and trade notes. `useTradeData` handles localStorage persistence, trade saving, deletion, and JSON/CSV export logic.

**Components** are organized by responsibility — each timeframe section, the confluence score, trade history, and dashboard all live in their own isolated files. The `Header` and `Footer` are fully standalone.

**Theming** is centralized in `theme.js`, which exports a single object containing all colors, fonts, and spacing values. Combined with `globals.css` for browser resets, style changes only need to happen in one place.

---

## Concepts Covered

Built around Smart Money Concepts (SMC) and ICT methodology:

- **Market Structure** — Break of Structure (BOS) and Change of Character (CHoCH)
- **Order Blocks (OB)** — Institutional supply and demand zones
- **Fair Value Gaps (FVG)** — Imbalances in price delivery
- **Liquidity** — Buy-side and sell-side liquidity pools
- **Draw on Liquidity** — Understanding where price is engineered to move next
- **Premium and Discount** — Fibonacci-based zone classification

---

## Who Is This For?

- Beginner to intermediate traders learning Smart Money Concepts
- Traders who understand individual timeframes but struggle to connect them
- Anyone who wants a structured, repeatable pre-trade routine
- Forex and Indices traders (EURUSD, GBPUSD, US30, NAS100, etc.)

---

## Roadmap

- [x] Save and export trade log as JSON and CSV
- [x] Trade history with delete functionality
- [x] Analytics dashboard
- [ ] Dark/light mode toggle
- [ ] Add support for Crypto and Stocks markets
- [ ] Session tracker (London / New York / Asian)
- [ ] Mobile-optimized layout
- [ ] PDF export for trade log

---

## Contributing

Contributions, ideas, and feedback are welcome. Feel free to open an issue or submit a pull request.

1. Fork the project
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## Disclaimer

This tool is for **educational purposes only**. Nothing in this project constitutes financial advice. Trading involves significant risk. Always practice on a demo account before trading live capital.

---

## License

Distributed under the MIT License. See `LICENSE` for more information.

---

## Acknowledgements

- Inspired by ICT (Inner Circle Trader) methodology
- Built for the SMC trading community

---

*"Patience is the edge — never skip steps."*
