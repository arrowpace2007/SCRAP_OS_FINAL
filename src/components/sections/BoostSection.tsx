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

  // Helper to get next level info
  const getModuleInfo = (type: 'battery' | 'speed' | 'storage') => {
    const currentLvl = gameState.upgrades[type];
    const cost = COMPONENT_COSTS[currentLvl];
    const isMax = !cost;

    // Configs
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
          icon: <IconBattery />,
          cost,
          isMax
        };
      case 'speed':
        return {
          name: "MINING SPEED",
          desc: "Faster coin generation",
          current: currentConfig.coinRate.toFixed(3),
          next: nextConfig ? nextConfig.coinRate.toFixed(3) : "MAX",
          unit: "/S",
          icon: <IconGraph />,
          cost,
          isMax
        };
      case 'storage':
        return {
          name: "STORAGE",
          desc: "Increases max capacity",
          current: currentConfig.capacity,
          next: nextConfig ? nextConfig.capacity : "MAX",
          unit: "PTS",
          icon: <IconStorage />,
          cost,
          isMax
        };
    }
  };

  const modules: { type: 'battery' | 'speed' | 'storage'; info: any }[] = [
    { type: 'storage', info: getModuleInfo('storage') },
    { type: 'speed', info: getModuleInfo('speed') },
    { type: 'battery', info: getModuleInfo('battery') },
  ];

  return (
    <div className="boost-section">
      <div className="boost-header">
        <h1 className="header-large">BOOST</h1>
        <p className="subtitle">UPGRADE YOUR MINING RIG</p>
        <div className="separator"></div>
      </div>

      <div className="modules-list">
        {modules.map(({ type, info }, idx) => {
          const canAfford = !info.isMax && gameState.totalCoins >= info.cost;

          return (
            <div key={idx} className="module-item panel">
              <div className="module-left">
                <div className="module-icon-box">
                  {info.icon}
                </div>
                <div className="module-info">
                  <div className="module-meta">
                    <span className="lvl-badge">LVL {gameState.upgrades[type]}</span>
                    <span className="module-desc">{info.desc}</span>
                  </div>
                  <h3 className="module-name">{info.name}</h3>
                  <div className="module-stats">
                    <span className="stat-current">{info.current}</span>
                    {!info.isMax && (
                      <>
                        <span className="stat-arrow">→</span>
                        <span className="stat-next">{info.next}</span>
                      </>
                    )}
                    <span className="stat-unit">{info.unit}</span>
                  </div>
                </div>
              </div>

              <div className="module-right">
                {!info.isMax ? (
                  <button
                    className={`upgrade-btn ${canAfford ? "active" : "disabled"}`}
                    onClick={() => onUpgrade(type)}
                    disabled={!canAfford}
                  >
                    <span className="btn-label">UPGRADE</span>
                    <span className="btn-cost">-{info.cost}</span>
                  </button>
                ) : (
                  <div className="max-badge">MAXED</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="tech-note">
        <p>SYSTEM LEVEL: {gameState.level} // Upgrade all modules to increase System Level.</p>
      </div>

      <div className="balance-footer">
        <span>YOUR BALANCE</span>
        <span className="font-mono text-xl">{gameState.totalCoins.toFixed(2)} PTS</span>
      </div>

      {/* How to Play Modal */}
      <HowToPlayModal isOpen={showHowToPlay} onClose={() => setShowHowToPlay(false)} />

      <style jsx>{`
        .boost-section {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .boost-header { text-align: center; }
        .header-large {
          font-size: 3.5rem;
          font-weight: 900;
          font-style: italic;
          line-height: 1;
          letter-spacing: -2px;
        }
        .subtitle {
          font-family: var(--font-tech);
          font-size: 0.7rem;
          letter-spacing: 3px;
          color: #8B8B8B;
          margin: 8px 0;
        }
        .separator { height: 4px; background: #1D1D1D; margin-top: 8px; }

        .modules-list { display: flex; flex-direction: column; gap: 16px; }

        .module-item {
          display: flex; justify-content: space-between; align-items: center;
          padding: 16px; background: white; border: 3px solid #1D1D1D;
          box-shadow: 4px 4px 0px #1D1D1D;
        }

        .module-left { display: flex; gap: 16px; align-items: center; }

        .module-icon-box {
          width: 50px; height: 50px; border: 2px solid #1D1D1D;
          display: flex; align-items: center; justify-content: center;
          color: #1D1D1D;
        }

        .module-info { display: flex; flex-direction: column; }
        .module-meta { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
        
        .lvl-badge {
          background: #1D1D1D; color: white; font-size: 0.6rem;
          padding: 2px 4px; font-weight: 700;
        }
        .module-desc { font-size: 0.6rem; color: #8B8B8B; font-style: italic; }
        .module-name { font-size: 1.5rem; line-height: 1; }

        .module-stats {
            display: flex;
            align-items: center;
            gap: 6px;
            font-family: var(--font-mono);
            font-size: 0.9rem;
            margin-top: 2px;
        }
        .stat-current { color: #8B8B8B; }
        .stat-arrow { color: #F4A261; font-weight: bold; }
        .stat-next { color: #1D1D1D; font-weight: 700; }
        .stat-unit { font-size: 0.7rem; color: #8B8B8B; align-self: flex-end; margin-bottom: 2px; }

        .upgrade-btn {
          background: #F5F0E6; border: 2px solid #E0E0E0;
          padding: 8px 16px; display: flex; flex-direction: column; align-items: center;
          cursor: not-allowed; color: #C0C0C0;
          min-width: 80px;
        }
        .upgrade-btn.active {
          background: white; border: 2px solid #1D1D1D;
          box-shadow: 2px 2px 0px #1D1D1D; cursor: pointer; color: #1D1D1D;
        }
        .upgrade-btn.active:active { transform: translate(2px, 2px); box-shadow: none; }
        .btn-label { font-family: var(--font-header); font-weight: 700; font-size: 0.8rem; }
        .btn-cost { font-family: var(--font-header); font-weight: 900; font-size: 1rem; }

        .max-badge {
          background: #2A9D8F; color: white; padding: 4px 8px;
          font-weight: 900; font-size: 0.8rem; border: 2px solid #1D1D1D;
        }

        .tech-note {
          border: 1px dashed #1D1D1D; padding: 12px;
          font-size: 0.7rem; color: #8B8B8B; font-family: var(--font-tech); text-align: center;
        }

        .balance-footer {
          display: flex; justify-content: space-between; align-items: center;
          background: white; border: 3px solid #1D1D1D;
          padding: 12px 16px; font-family: var(--font-header); font-weight: 700;
        }
      `}</style>
    </div>
  );
};
