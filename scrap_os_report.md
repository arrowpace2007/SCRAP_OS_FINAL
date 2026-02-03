# SCRAP.OS: Comprehensive System Report

**Version:** SYSTEM V.1.0  
**Date:** 2026-02-03  
**Status:** PRODUCTION READY  
**Platform:** Telegram Mini App (Web)

---

## 1. Executive Summary

**SCRAP.OS** is a high-fidelity Telegram Mini App that gamifies the experience of "mining" cryptocurrency through a sci-fi/industrial narrative. It transforms a standard clicker/miner mechanic into a cohesive "System Restoration" simulation.

Users act as **Operators** tasked with restoring an ancient, degraded operating system. By mining resources (PTS), managing power levels, and recruiting other nodes (users), they work towards the global goal of restoring server integrity.

The application leverages a modern **Next.js** frontend with a **Firebase** backend foundation, integrated seamlessly into Telegram via `twa-dev/sdk`. It features a "Bauhaus-Industrial" aesthetic with high-contrast UI, haptic feedback, and immersive micro-interactions.

![SCRAP.OS Dashboard](/Users/parammalik/.gemini/antigravity/brain/7128d6bc-3fdc-4ae6-87f7-5cfd34eabe45/daily_supply_fix_verify_1770059194929.png)

---

## 2. Narrative & World Building

The core engagement hook is the **SCRAP.OS Narrative**. Instead of generic "mining," every action is framed as a system maintenance task.

*   **The World:** A post-digital wasteland where only "Scrap Data" remains.
*   **The User:** An "Operator" rebooting an old terminal.
*   **The Goal:** "Global Server Restoration" (Community Goal) and Personal System Upgrades.
*   **The Currency:** **PTS** (Points/Data Shards).
*   **The Antagonist:** "Bit Rot" and "Power Drain" (The energy mechanic).

### Key Terminology
*   **Mining** → "Protocol: Mining"
*   **Energy** → "Power Cell / Wake Time"
*   **Friends** → "Network Nodes"
*   **Ads** → "Signal Boost / Recharge"
*   **Withdrawal** → "Transfer to Wallet"

---

## 3. Core Gameplay Loop

The gameplay is designed around short, high-frequency sessions (checking in every ~1.5 - 2 hours).

### 3.1. Mining Protocol
The central mechanic is passive accumulation of **PTS** over time.
*   **Automated:** Mining continues while the app is open or closed, as long as the system is **ONLINE** (Awake).
*   **Rate:** Determined by the **Speed Upgrade** level. (0.005 PTS/s to 0.020 PTS/s).
*   **Capacity:** Limited by the **Storage Upgrade**. Once full ("Buffer Full"), mining stops until claimed.
*   **Claiming:** User must click **"INITIATE TRANSFER"** to move mined coins to their main Balance.

![Mining Protocol Panel](/Users/parammalik/.gemini/antigravity/brain/7128d6bc-3fdc-4ae6-87f7-5cfd34eabe45/mining_protocol_redesign_1770059470759.png)

### 3.2. Energy System (Power Cell)
The system consumes power to mine.
*   **Wake Time:** The duration the miner runs before going OFFLINE. (90 min to 130 min).
*   **Offline State:** Mining halts.
*   **Recharge:** Users must perform an action to reboot:
    *   **Watch Ad:** Instant recharge (High value for platform).
    *   **Pay Fee:** Spend PTS to recharge (Sink for economy).

### 3.3. Overdrive (Boost)
*   **Ad-Gated Feature:** "Activate Overdrive" button.
*   **Effect:** **2x Mining Speed** for a limited time (e.g., 2 hours).
*   **Visual:** "engaging overdrive" animation, Bauhaus Yellow accents.

### 3.4. Upgrade System (The Sink)
Users spend earned PTS to upgrade three core stats. Costs scale exponentially to create a long-term progression curve.

| Level | Cost | Coin Rate | Capacity | Wake Time | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | 0 | 0.005/s | 18 PTS | 90 min | Base System |
| **2** | 35 | 0.006/s | 22 PTS | 100 min | Minor Upgrade |
| **3** | 120 | 0.008/s | 28 PTS | 110 min | Efficiency Patch |
| **4** | 350 | 0.012/s | 40 PTS | 120 min | Overclocked |
| **5** | 1000 | 0.020/s | 60 PTS | 130 min | Max Performance |

---

## 4. Systems & Features

### 4.1. Daily Supply Log (Retention)
A 30-day streak system rewarding daily logins.
*   **Rewards:** Exponential growth (Day 1: 5 PTS → Day 30: 1000 PTS).
*   **Mechanic:** Resets if a day is missed.
*   **"Double It":** Users can watch an ad to apply a 1.5x - 2.0x multiplier to their daily reward.
*   **Design:** "Calendar Stamp" aesthetic using Bauhaus colors.

### 4.2. Network System (Viral Loop)
A 2-tier referral system to drive organic growth.
*   **Direct Referrals:** User shares a unique `start_param` link (e.g., `?startapp=ref_123`).
*   **Commission:** **10%** of all mining claims made by recruited friends are credited to the referrer.
*   **UI:** Shows "Active Nodes" and "Total Signal Strength" (Earnings).

![Network System](/Users/parammalik/.gemini/antigravity/brain/7128d6bc-3fdc-4ae6-87f7-5cfd34eabe45/referral_system_verification_1770055119704.png)

### 4.3. Mystery Box (Random Reward)
*   **Location:** "Arcade / Earn" Tab.
*   **Mechanic:** A daily loot box that requires a "Key" (Ad watch or SmartLink interaction).
*   **Rewards:** Random PTS amounts or "Ad Skip Tickets".

### 4.4. Gas Fee Simulator (Monetization)
*   **Concept:** Withdrawals to the TON blockchain require "Transmission Energy".
*   **Implementation:** User must watch 3 ads to fill the bar (0/3 → 3/3).
*   **Goal:** High CPM monetization event before value extraction.

---

## 5. Technical Architecture

### 5.1. Tech Stack
*   **Frontend Framework:** `Next.js 14` (App Router).
*   **Language:** TypeScript.
*   **Styling:** Vanilla CSS Modules (Scoped `style jsx`) for maximum customization and "Retro-Industrial" control. **No Tailwind**.
*   **State Management:** React `useState` / `useEffect` + Local Storage (for prototype persistence) + API sync.
*   **Platform Integration:** `@twa-dev/sdk` for Telegram User Ops.

### 5.2. File Structure
```
src/
├── app/
│   ├── api/                 # Next.js API Routes (Backend)
│   │   ├── referral/        # Referral logic (register, stats)
│   │   ├── user/            # User data management
│   ├── page.tsx             # Main Game Controller (Game Loop)
│   ├── layout.tsx           # Global Font/Theme definitions
├── components/
│   ├── sections/            # Major UI Tabs
│   │   ├── LabSection.tsx   # HOME: Mining & Upgrades
│   │   ├── EarnSection.tsx  # ARCADE: Daily Rewards & Tasks
│   │   ├── NetworkSection.tsx # FRIENDS: Referrals
│   ├── CoreUnit.tsx         # The animated "Face" of the AI
│   ├── BottomNav.tsx        # 5-Tab Navigation Bar
│   ├── DailyRewardModal.tsx # Login Bonus Logic
├── lib/
│   ├── gameConfig.ts        # Balancing Constants (Rates, Costs)
│   ├── telegram/            # Auth & Validation helper
```

### 5.3. Key Algorithms
*   **Referral Tracking:**
    1.  User starts bot with `/start ref_123`.
    2.  `page.tsx` captures `start_param`.
    3.  `useEffect` calls `/api/referral/register`.
    4.  Backend links `NewUserID` -> `ReferredBy: 123`.
*   **Mining Math:**
    `Earned = Rate * (Now - LastUpdateTime)`
    `Capped = Min(Earned, MaxCapacity - CurrentBuffer)`

---

## 6. Design Philosophy (Bauhaus Industrial)

The app adheres to a strict visual language defined in `LabSection.tsx` and global styles.

1.  **Palette:**
    *   **Background:** Off-white Cream (`#F5F0E6`) - avoiding sterile white.
    *   **Structure:** Dark Charcoal (`#1D1D1D`) - bold outlines.
    *   **Accents:**
        *   **Safety Red (`#E63946`):** Critical Actions (Withdraw, Offline).
        *   **Signal Teal (`#2A9D8F`):** Status (Online), Success.
        *   **Industrial Yellow/Orange (`#F4A261`):** Energy, Speed, Overdrive.
2.  **Typography:**
    *   **Headers:** `Montserrat` (Bold, Industrial).
    *   **Data:** `Share Tech Mono` (Digital readouts).
    *   **Body:** `Inter` (Readability).
3.  **UI Elements:**
    *   **Hazard Stripes:** Used on high-value buttons.
    *   **Blinking LEDs:** Indicate system life.
    *   **Thick Borders:** 2px-3px solid borders to mimic physical machinery.

---

## 7. Future Roadmap

1.  **Wallet Connect:** Actual integration with TON Connect UI for token withdrawals.
2.  **Social Tasks:** "Follow on Twitter" for rewards check.
3.  **Leaderboard:** Global ranking of "Top Operators" based on System Level.

---

**Generated by Antigravity AI**  
*Lead Developer Assistant*
