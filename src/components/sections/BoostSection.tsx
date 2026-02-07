"use client";

import { FC, useState } from "react";
import { GameState, LEVEL_CONFIG, COMPONENT_COSTS } from "@/lib/gameConfig";
import { HowToPlayModal } from "@/components/HowToPlayModal";
import { IconBattery, IconGraph, IconStorage } from "@/components/Icons";

interface BoostSectionProps {
  gameState: GameState;
  onUpgrade: (component: 'battery' | 'speed' | 'storage') => void;
}

export const BoostSection: FC<BoostSectionProps> = ({
  gameState,
  onUpgrade,
}) => {
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  const getModuleInfo = (type: 'battery' | 'speed' | 'storage') => {
    const currentLvl = gameState.upgrades[type];
    const cost = COMPONENT_COSTS[currentLvl];
    const isMax = !cost;
    const currentConfig = LEVEL_CONFIG[currentLvl] || LEVEL_CONFIG[1];
    const nextConfig = LEVEL_CONFIG[currentLvl + 1];

    switch (type) {
      case 'battery':
        return {
          name: "BATTERY",
          desc: "Extends mining duration",
          current: (currentConfig.wakeTime / 60).toFixed(0),
          next: nextConfig ? (nextConfig.wakeTime / 60).toFixed(0) : "MAX",
          unit: "MIN",
          icon: <IconBattery size={36} />,
          cost, isMax, lvl: currentLvl
        };
      case 'speed':
        return {
          name: "MINING\nSPEED",
          displayName: "MINING SPEED",
          desc: "Faster coin generation",
          current: currentConfig.coinRate.toFixed(3),
          next: nextConfig ? nextConfig.coinRate.toFixed(3) : "MAX",
          unit: "/S",
          icon: <IconGraph size={36} />,
          cost, isMax, lvl: currentLvl
        };
      case 'storage':
        return {
          name: "STORAGE",
          desc: "Increases max capacity",
          current: currentConfig.capacity,
          next: nextConfig ? nextConfig.capacity : "MAX",
          unit: "PTS",
          icon: <IconStorage size={36} />,
          cost, isMax, lvl: currentLvl
        };
    }
  };

  const modules: { type: 'battery' | 'speed' | 'storage'; info: ReturnType<typeof getModuleInfo> }[] = [
    { type: 'storage', info: getModuleInfo('storage') },
    { type: 'speed', info: getModuleInfo('speed') },
    { type: 'battery', info: getModuleInfo('battery') },
  ];

  return (
    <div className="boost-section">
      {/* Header */}
      <header className="section-header">
        <h1 className="title">BOOST</h1>
        <p className="subtitle">UPGRADE YOUR MINING RIG</p>
      </header>

      {/* Module Cards */}
      <div className="modules-list">
        {modules.map(({ type, info }) => {
          const canAfford = !info.isMax && gameState.totalCoins >= info.cost;

          return (
            <div key={type} className="module-card">
              {/* Left: Icon */}
              <div className="card-icon">
                {info.icon}
              </div>

              {/* Middle: Content */}
              <div className="card-content">
                <div className="card-header-row">
                  <span className="lvl-badge">LVL {info.lvl}</span>
                  <span className="module-desc">{info.desc}</span>
                </div>
                <h3 className="module-name">{info.name.replace('\n', ' ')}</h3>
                <div className="stats-row">
                  <span className="current-val">{info.current}</span>
                  {!info.isMax && (
                    <>
                      <span className="arrow">→</span>
                      <span className="next-val">{info.next}</span>
                    </>
                  )}
                  <span className="unit">{info.unit}</span>
                </div>
              </div>

              {/* Right: Upgrade Button */}
              <div className="card-action">
                {!info.isMax ? (
                  <button
                    className={`upgrade-btn ${canAfford ? 'active' : 'disabled'}`}
                    disabled={!canAfford}
                    onClick={() => onUpgrade(type)}
                  >
                    <span>UPGRADE</span>
                    <span className="cost">-{info.cost}</span>
                  </button>
                ) : (
                  <div className="max-label">MAX</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="system-footer">
        SYSTEM LEVEL: {gameState.level} // Upgrade all modules to increase System Level.
      </div>

      {/* Balance Bar */}
      <div className="balance-bar">
        <span className="balance-label">YOUR BALANCE</span>
        <span className="balance-val">{gameState.totalCoins.toFixed(2)} PTS</span>
      </div>

      <HowToPlayModal isOpen={showHowToPlay} onClose={() => setShowHowToPlay(false)} />

      <style jsx>{`
        .boost-section {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 12px 8px 140px 8px;
        }

        /* Header */
        .section-header {
          text-align: center;
          margin-bottom: 8px;
        }
        .title {
          font-family: var(--font-poster);
          font-size: 2.4rem;
          font-style: italic;
          color: var(--color-ink);
          margin: 0;
          line-height: 1;
        }
        .subtitle {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          color: #888;
          letter-spacing: 2px;
          margin: 8px 0 0 0;
        }

        /* Module Cards */
        .modules-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .module-card {
          display: flex;
          align-items: center;
          background: white;
          border: 2px solid var(--color-ink);
          padding: 16px;
          gap: 16px;
        }

        .card-icon {
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #AAA;
          border: 2px solid #EEE;
          flex-shrink: 0;
        }

        .card-content {
          flex: 1;
        }
        .card-header-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 4px;
        }
        .lvl-badge {
          background: #E0E0E0;
          font-family: var(--font-mono);
          font-size: 0.55rem;
          font-weight: bold;
          padding: 2px 6px;
          color: #555;
        }
        .module-desc {
          font-family: var(--font-body);
          font-size: 0.7rem;
          color: #888;
        }
        .module-name {
          font-family: var(--font-poster);
          font-size: 1.4rem;
          font-style: italic;
          margin: 0 0 4px 0;
          line-height: 1.1;
        }
        .stats-row {
          display: flex;
          align-items: baseline;
          gap: 6px;
          font-family: var(--font-mono);
        }
        .current-val {
          font-size: 0.9rem;
          color: #888;
        }
        .arrow {
          color: #AAA;
        }
        .next-val {
          font-size: 0.95rem;
          font-weight: bold;
          color: var(--color-ink);
        }
        .unit {
          font-size: 0.65rem;
          color: #AAA;
        }

        .card-action {
          flex-shrink: 0;
        }
        .upgrade-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #F0EDE6;
          border: 1px solid #DDD;
          padding: 12px 16px;
          font-family: var(--font-mono);
          cursor: pointer;
        }
        .upgrade-btn span:first-child {
          font-size: 0.65rem;
          font-weight: bold;
          color: #888;
          letter-spacing: 0.5px;
        }
        .upgrade-btn .cost {
          font-family: var(--font-poster);
          font-size: 1rem;
          color: #888;
        }
        .upgrade-btn.disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .upgrade-btn.active:hover {
          background: #E8E5DE;
        }

        .max-label {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: #06D6A0;
          font-weight: bold;
          padding: 12px 16px;
        }

        /* Footer */
        .system-footer {
          background: white;
          border: 1px solid #DDD;
          padding: 12px;
          text-align: center;
          font-family: var(--font-mono);
          font-size: 0.65rem;
          color: #888;
        }

        /* Balance Bar */
        .balance-bar {
          position: fixed;
          bottom: 84px;
          left: 50%;
          transform: translateX(-50%);
          width: calc(100% - 32px);
          max-width: 398px;
          background: white;
          border: 2px solid var(--color-ink);
          padding: 12px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 90;
        }
        .balance-label {
          font-family: var(--font-poster);
          font-size: 1rem;
        }
        .balance-val {
          font-family: var(--font-poster);
          font-size: 1.1rem;
        }
      `}</style>
    </div>
  );
};
