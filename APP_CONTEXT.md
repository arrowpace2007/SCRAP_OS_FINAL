# TON MINER - Project Blueprint & Context

## 1. Project Overview
**TON Miner** is a high-fidelity Telegram Mini App (TMA) styled idle-mining game. The concept revolves around managing a digital mining rig with an industrial/analog aesthetic. Players mine "PTS" (Points), manage battery life, upgrade their rig, and play mini-games to boost potential.

**Core Loop:** Mine -> Collect -> Upgrade -> Mine Faster.

---

## 2. Design System & Aesthetic
The visual identity is a strict **"Industrial Bauhaus"** theme. It avoids generic "crypto" looks in favor of a clean, technical, and slightly retro-futuristic style.

*   **Color Palette**:
    *   **Background**: Cream (`#F5F0E6`) - Primary canvas.
    *   **Foreground/UI**: Dark Grey/Black (`#1D1D1D`) - Borders, text, primary elements.
    *   **Accents**:
        *   Red (`#E63946`) - Alerts, Speed, Power.
        *   Orange (`#F4A261`) - Battery, Warning.
        *   Blue (`#457B9D`) - Storage, Cooling.
        *   Teal (`#2A9D8F`) - Probability/Luck.
*   **Typography**:
    *   **Headers**: `Rajdhani` (Bold, uppercase, technical).
    *   **Data/Numbers**: `Share Tech Mono` (Digital readout look).
    *   **Body**: `Inter` (Clean readability).
*   **UI Elements**:
    *    Thick 2px-4px borders (`border-4 border-[#1D1D1D]`).
    *   Sharp corners (no rounded soft buttons, industrial boxy feel).
    *   "Card" layouts with hard drop shadows (`box-shadow: 8px 8px 0px #1D1D1D`).

---

## 3. Core Mechanics

### A. The Lab (Mining Core)
*   **Mining**: Automatic passive visual mining when "Online".
*   **Battery System**:
    *   Mining consumes "Wake Time" (Battery).
    *   **Depleted State**: Mining stops.
    *   **Recharge Options**:
        1.  **Watch Ad**: Free full recharge.
        2.  **Pay Fee**: Pay **1/3 (33%)** of current uncollected coins to recharge instantly.
*   **Storage**: Coins accumulate in a buffer. If capacity is full, mining stops until collected.

### B. Boost (Upgrades)
Players upgrade their rig to improve stats.
*   **Levels**: 1 through 5 (Tiered costs).
*   **Stat Upgrades**:
    1.  **Mining Speed** (`coinRate`): PTS earned per second.
    2.  **Battery Life** (`wakeTime`): Duration before depletion.
    3.  **Storage** (`capacity`): Max PTS held before collection is required.

### C. Kinetic Probability (Mini-Game)
A wheel of fortune style module.
*   **Cooldown**: Spin every 3 minutes.
*   **Rewards**:
    *   **Multipliers**: 0.5, 1.0, 2.0, 3.0, 5.0, 10, 20 (Red segment).
    *   **⚡ (RST)**: Instant full battery recharge (saves fee/ad).
*   **Visuals**: Clean industrial rim, rotating spoke, digital result display in center.

### D. The Bank (Wallet)
*   **Withdrawals**: Users transfer collected "Total Liquidity" (Total Coins) to their wallet (simulated or TON Connect).
*   **Interface**: Displays current balance and transaction history (conceptually).

---

## 4. Technical Architecture

### Stack
*   **Framework**: Next.js 14 (App Router).
*   **Styling**: Tailwind CSS + Custom CSS modules for complex animations.
*   **Icons**: Lucide React + Custom SVG components (`Icons.tsx`).
*   **State Management**: React `useState` + `useEffect` for game loop on client-side.
*   **Persistence**: `localStorage` ("ton-miner-state-v2") to save progress between sessions.

### Key Components
*   `src/app/page.tsx`: Main Game Controller. Handles the "Tick" loop (setInterval), save/load logic, and upgrade transactions.
*   `src/components/sections/LabSection.tsx`: The primary UI. Renders the Robot Face (status), Battery Panel, and Wheel.
*   `src/components/sections/BoostSection.tsx`: Upgrade menu with "Next Level" preview stats.
*   `src/components/ProbabilityModule.tsx`: The spinning wheel logic and SVG rendering.
*   `src/components/LoadingScreen.tsx`: Minimalist light-mode "Bauhaus Orbit" boot animation.

---

## 5. Recent Logic Updates (Current State)
*   **Recharge Fee**: Logic updated to charge **1/3** of uncollected coins (previously 1/4).
*   **Loading Screen**: New minimalist Cream background with Red/Black orbit animation (2s delay).
*   **Wheel Icons**: "RST" text replaced with Lightning Bolt icon. "JP" text replaced with "20".
*   **How To Play**: Added specific "Withdrawals" section.

---

## 6. Future Roadmap Context
*   **TON Integration**: Connecting real wallets via TON Connect.
*   **Social Features**: Leaderboards or Referral systems.
*   **Skinning**: Changing the Robot Face or Rig appearance.
