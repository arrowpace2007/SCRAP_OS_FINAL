"use client";

import { FC, useState } from "react";
import { GameState } from "@/lib/gameConfig";
import { CoreUnit } from "@/components/CoreUnit";
import { HowToPlayModal } from "@/components/HowToPlayModal";
import { IconBattery, IconGraph, IconStorage } from "@/components/Icons";
import { ClaimModal } from "@/components/ClaimModal";

interface LabSectionProps {
    gameState: GameState;
    levelConfig: { coinRate: number; capacity: number; wakeTime: number };
    onCollect: (multiplier: number) => void;
    onWakeUp: (method: "ad" | "coins") => void;
    onOverdrive?: () => Promise<boolean>;
}

export const LabSection: FC<LabSectionProps> = ({
    gameState,
    levelConfig,
    onCollect,
    onWakeUp,
    onOverdrive,
}) => {
    const [showHowToPlay, setShowHowToPlay] = useState(false);
    const [showClaimModal, setShowClaimModal] = useState(false);

    // Calculate Dynamic Restoration Status (Max Level = 5 per stat * 3 stats = 15 total)
    const MAX_TOTAL_LEVELS = 15;
    const currentTotalLevels = gameState.upgrades.battery + gameState.upgrades.speed + gameState.upgrades.storage;
    const restorationPercent = Math.min(100, Math.floor((currentTotalLevels / MAX_TOTAL_LEVELS) * 100));

    return (
        <div className="lab-section">
            {/* Header & Balance */}
            <div className="portfolio-header">
                <div>
                    <h1 className="logo-text">SCRAP.OS</h1>
                    <span className="version-tag">SYSTEM V.1.0</span>
                </div>
                <div className="balance-display">
                    <span className="balance-label">OPERATOR BALANCE</span>
                    <div className="balance-value">
                        {gameState.totalCoins.toFixed(2)} <span className="currency-tag">PTS</span>
                    </div>
                </div>
            </div>

            {/* Server Restoration Bar - DYNAMIC GOAL */}
            <div className="restoration-container">
                <div className="restoration-header">
                    <span className="res-label">SYSTEM INTEGRITY</span>
                    <span className="res-val">{restorationPercent}%</span>
                </div>
                <div className="res-track">
                    <div className="res-fill" style={{ width: `${restorationPercent}%` }}>
                        <div className="res-glitch"></div>
                    </div>
                </div>
            </div>

            {/* Stats Bar - RENAMED */}
            <div className="stats-bar">
                <div className="stat-item">
                    <span className="stat-icon"><IconBattery size={24} /></span>
                    <span className="stat-label">POWER CELL</span>
                    <span className="stat-value">{gameState.isAwake ? `${(gameState.wakeTimeRemaining / 60).toFixed(0)}m` : "0m"}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-icon"><IconGraph size={24} /></span>
                    <span className="stat-label">OVERCLOCK</span>
                    <span className="stat-value">{levelConfig.coinRate}/S</span>
                </div>
                <div className="stat-item">
                    <span className="stat-icon"><IconStorage size={24} /></span>
                    <span className="stat-label">BUFFER</span>
                    <span className="stat-value">{levelConfig.capacity}</span>
                </div>
                <button className="help-btn" onClick={() => setShowHowToPlay(true)}>?</button>
            </div>

            {/* Main Core Panel */}
            <div className="panel panel-core">
                <div className="core-header">
                    <div className="header-group">
                        <span className="label">SYSTEM STATUS</span>
                        <div className="value-row">
                            <span className={`status-dot ${gameState.isAwake ? "online" : "offline"}`}></span>
                            <span className="value">{gameState.isAwake ? "ONLINE" : "OFFLINE"}</span>
                        </div>
                    </div>
                    <div className="header-group right">
                        <span className="label">POWER STATUS</span>
                        <div className="value-row">
                            <IconBattery size={16} />
                            <span className="value font-mono">
                                {gameState.isAwake ? `${(gameState.wakeTimeRemaining / 60).toFixed(1)} MIN` : "DRAINED"}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="spacer h-4"></div>

                <CoreUnit
                    isAwake={gameState.isAwake}
                    currentCoins={gameState.currentCoins}
                    capacity={levelConfig.capacity}
                    isOverdriveActive={gameState.overdriveEndTime ? gameState.overdriveEndTime > Date.now() : false}
                />

                <div className="extraction-meta mt-2 flex justify-between text-xs font-mono text-gray-500">
                    <span>BUFFER: {gameState.currentCoins.toFixed(2)}/{levelConfig.capacity.toFixed(2)} PTS</span>
                    <span>{Math.floor((gameState.currentCoins / levelConfig.capacity) * 100)}%</span>
                </div>
            </div>

            {/* Energy / Action Panel */}
            <div className={`panel ${gameState.isAwake ? "panel-active" : "panel-alert"}`}>
                {gameState.isAwake ? (
                    <div className="operation-controls">
                        <div className="flex justify-between items-end mb-2">
                            <h3 className="text-xl">MINING PROTOCOL ACTIVE</h3>
                            <span className="font-mono text-sm">{gameState.currentCoins.toFixed(3)} PTS</span>
                        </div>
                        <button
                            className="btn btn-primary btn-full"
                            onClick={() => setShowClaimModal(true)}
                            disabled={gameState.currentCoins <= 0}
                        >
                            TRANSFER TO WALLET
                        </button>

                        {/* Overdrive Button */}
                        {onOverdrive && (!gameState.overdriveEndTime || gameState.overdriveEndTime <= Date.now()) && (
                            <button
                                className="btn btn-action mt-2"
                                style={{ background: '#1D1D1D', color: '#00FFFF', border: '1px solid #00FFFF' }}
                                onClick={onOverdrive}
                            >
                                <span className="action-icon">🚀</span>
                                <span className="action-text">ACTIVATE OVERDRIVE (2X SPEED)</span>
                            </button>
                        )}

                        {/* Active Overdrive Timer */}
                        {gameState.overdriveEndTime && gameState.overdriveEndTime > Date.now() && (
                            <div className="mt-2 text-center font-mono text-xs text-[#00FFFF]">
                                OVERDRIVE ACTIVE: {((gameState.overdriveEndTime - Date.now()) / 1000 / 60).toFixed(0)}M REMAINING
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="energy-depleted">
                        <div className="alert-header">
                            <h2 className="header-alert">POWER CELL DRAINED</h2>
                            <p className="sub-alert">SYSTEM OFFLINE • RECHARGE REQUIRED</p>
                        </div>

                        <div className="recharge-grid">
                            <button
                                className="btn btn-white btn-action"
                                onClick={() => onWakeUp("ad")}
                            >
                                <span className="action-icon">⚡</span>
                                <span className="action-text">WATCH AD</span>
                            </button>

                            <button
                                className="btn btn-transparent-white btn-action"
                                onClick={() => onWakeUp("coins")}
                            >
                                <span className="action-label">PAY RECHARGE FEE</span>
                                <span className="action-cost">{(gameState.level * 10).toFixed(0)} PTS</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* How to Play Modal */}
            <HowToPlayModal isOpen={showHowToPlay} onClose={() => setShowHowToPlay(false)} />

            <ClaimModal
                isOpen={showClaimModal}
                onClose={() => setShowClaimModal(false)}
                amount={gameState.currentCoins}
                onClaim={(method) => {
                    onCollect(method === "double" ? 2 : 1);
                    setShowClaimModal(false);
                }}
            />

            <style jsx>{`
        .lab-section {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .portfolio-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 4px;
          border-bottom: 3px solid #1D1D1D;
          padding-bottom: 12px;
        }

        .logo-text {
          font-family: var(--font-header);
          font-weight: 900;
          font-style: italic;
          font-size: 1.8rem;
          line-height: 1;
        }
        
        .version-tag {
            font-size: 0.6rem;
            font-weight: 700;
            color: #E76F51;
            letter-spacing: 1px;
        }

        .balance-display {
          text-align: right;
        }

        .balance-label {
          font-family: var(--font-tech);
          font-size: 0.65rem;
          color: #8B8B8B;
          letter-spacing: 1px;
          display: block;
        }

        .balance-value {
          font-family: var(--font-header);
          font-size: 1.5rem;
          font-weight: 700;
          line-height: 1;
        }

        .currency-tag {
          font-size: 0.8rem;
          background: #1D1D1D;
          color: white;
          padding: 2px 4px;
          vertical-align: middle;
        }

        /* Server Restoration Bar */
        .restoration-container {
            background: #EBE6DA;
            border: 2px solid #1D1D1D;
            padding: 8px;
            border-radius: 4px;
            margin-top: -8px;
            margin-bottom: 8px;
        }
        
        .restoration-header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 4px;
            font-size: 0.65rem;
            font-weight: 800;
            color: #555;
            letter-spacing: 0.5px;
        }
        
        .res-track {
            height: 12px;
            background: #D6CFC0;
            border: 1px solid #999;
            position: relative;
            overflow: hidden;
        }
        
        .res-fill {
            height: 100%;
            background: #E76F51;
            position: relative;
        }
        
        .res-glitch {
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%);
            animation: shimmer 2s infinite;
        }
        
        @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
        }

        .status-indicator {
          display: flex;
          font-family: var(--font-tech);
          font-size: 0.8rem;
          letter-spacing: 2px;
        }

        .panel-alert {
          background: #E63946;
          color: white;
          border: 3px solid #1D1D1D;
        }

        .recharge-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 12px;
        }

        .btn-white {
          background: white;
          color: #1D1D1D;
          border: none;
          font-weight: 900;
        }

        .btn-transparent-white {
          background: rgba(255,255,255,0.2);
          color: white;
          border: 2px solid white;
          display: flex;
          flex-direction: column;
          line-height: 1.2;
        }

        .stats-bar {
          display: flex;
          gap: 8px;
          padding: 8px 0 12px 0;
          border-bottom: 3px solid #1D1D1D;
          align-items: center;
          margin-bottom: 12px;
          margin-top: -4px;
        }

        .stat-item {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          color: #1D1D1D;
        }

        .stat-icon {
          font-size: 1.2rem;
          color: #1D1D1D;
        }

        .stat-label {
          font-size: 0.55rem;
          color: #8B8B8B;
          letter-spacing: 1px;
        }

        .stat-value {
          font-family: var(--font-mono);
          font-size: 0.9rem;
          color: #1D1D1D;
          font-weight: 700;
        }

        .help-btn {
          width: 32px;
          height: 32px;
          background: #F4A261;
          border: 2px solid #1D1D1D;
          font-weight: 900;
          font-size: 1rem;
          cursor: pointer;
          color: #1D1D1D;
        }

        /* Core Header Styles */
        .core-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            margin-bottom: 12px;
            padding: 0 4px;
        }

        .header-group {
            display: flex;
            flex-direction: column;
            gap: 4px;
        }

        .header-group.right {
            align-items: flex-end;
        }

        .label {
            font-family: var(--font-tech);
            font-size: 0.65rem;
            letter-spacing: 2px;
            color: #8B8B8B;
            text-transform: uppercase;
        }

        .value-row {
            display: flex;
            align-items: center;
            gap: 8px;
            color: #1D1D1D;
        }

        .value {
            font-family: var(--font-header);
            font-weight: 700;
            font-size: 1.1rem;
            line-height: 1;
        }

        .status-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
        }

        .status-dot.online {
            background-color: #2A9D8F;
            box-shadow: 0 0 8px #2A9D8F;
            animation: pulse-green 2s infinite;
        }

        .status-dot.offline {
            background-color: #E63946;
        }

        @keyframes pulse-green {
            0% { opacity: 1; }
            50% { opacity: 0.5; }
            100% { opacity: 1; }
        }
      `}</style>
        </div>
    );
};
