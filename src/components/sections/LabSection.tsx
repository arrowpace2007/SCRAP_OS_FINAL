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
                        <div className="protocol-header">
                            <h3 className="protocol-title">
                                <span className="blink-dot"></span>
                                PROTOCOL: MINING
                            </h3>
                            <div className="protocol-stats">
                                <span className="stat-label">OUTPUT</span>
                                <span className="stat-val font-mono">{(levelConfig.coinRate * (gameState.overdriveEndTime && gameState.overdriveEndTime > Date.now() ? 2 : 1)).toFixed(3)}/S</span>
                            </div>
                        </div>

                        <div className="protocol-display">
                            <span className="display-label">ACCUMULATED RESOURCES</span>
                            <div className="display-value">
                                {gameState.currentCoins.toFixed(3)} <span className="unit">PTS</span>
                            </div>
                        </div>

                        <button
                            className="btn-hazard"
                            onClick={() => setShowClaimModal(true)}
                            disabled={gameState.currentCoins <= 0}
                        >
                            <div className="hazard-stripes"></div>
                            <span className="btn-content">INITIATE TRANSFER</span>
                        </button>

                        {/* Overdrive Module */}
                        {onOverdrive && (!gameState.overdriveEndTime || gameState.overdriveEndTime <= Date.now()) && (
                            <button
                                className="btn-overdrive"
                                onClick={onOverdrive}
                            >
                                <span className="action-icon">🚀</span>
                                <div className="overdrive-text">
                                    <span className="main">ENGAGE OVERDRIVE</span>
                                    <span className="sub">BOOST OUTPUT 2X</span>
                                </div>
                            </button>
                        )}

                        {/* Active Overdrive Timer */}
                        {gameState.overdriveEndTime && gameState.overdriveEndTime > Date.now() && (
                            <div className="overdrive-active-display">
                                <span className="blink">⚡ OVERDRIVE ENGAGED ⚡</span>
                                <span className="timer font-mono">{((gameState.overdriveEndTime - Date.now()) / 1000 / 60).toFixed(0)}M REMAINING</span>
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

        /* --- New Mining Protocol Styles --- */
        .operation-controls {
            padding: 4px;
        }

        .protocol-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;
            padding-bottom: 8px;
            border-bottom: 1px dashed #1D1D1D;
        }

        .protocol-title {
            font-family: var(--font-tech);
            font-size: 0.75rem;
            font-weight: 700;
            color: #1D1D1D;
            display: flex;
            align-items: center;
            gap: 6px;
            letter-spacing: 1px;
        }

        .blink-dot {
            width: 6px;
            height: 6px;
            background: #2A9D8F;
            border-radius: 50%;
            animation: pulse-green 1s infinite;
        }

        .protocol-stats {
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            line-height: 1;
        }

        .stat-label {
            font-size: 0.5rem;
            color: #888;
            font-weight: 700;
        }
        
        .stat-val {
            font-size: 0.8rem;
            font-weight: 700;
            color: #1D1D1D;
        }

        .protocol-display {
            background: #D6CFC0;
            border: 2px inset #FFF;
            padding: 8px;
            margin-bottom: 12px;
            font-family: var(--font-mono);
        }

        .display-label {
            display: block;
            font-size: 0.55rem;
            color: #555;
            font-weight: 700;
            margin-bottom: 2px;
        }

        .display-value {
            font-size: 1.4rem;
            font-weight: 700;
            color: #1D1D1D;
        }

        .unit {
            font-size: 0.8rem;
            opacity: 0.6;
        }

        .btn-hazard {
            width: 100%;
            position: relative;
            background: #E63946;
            color: #FFF;
            border: 3px solid #1D1D1D;
            height: 56px;
            overflow: hidden;
            cursor: pointer;
            box-shadow: 4px 4px 0 #1D1D1D;
            transition: transform 0.1s, box-shadow 0.1s;
        }

        .btn-hazard:active {
            transform: translate(2px, 2px);
            box-shadow: 2px 2px 0 #1D1D1D;
        }

        .btn-hazard:disabled {
            background: #555;
            cursor: not-allowed;
            opacity: 0.7;
        }

        .hazard-stripes {
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: repeating-linear-gradient(
                45deg,
                rgba(0,0,0,0.1),
                rgba(0,0,0,0.1) 10px,
                transparent 10px,
                transparent 20px
            );
        }

        .btn-content {
            position: relative;
            font-family: var(--font-header);
            font-weight: 900;
            font-size: 1.1rem;
            z-index: 1;
            letter-spacing: 1px;
            text-shadow: 2px 2px 0 rgba(0,0,0,0.2);
        }

        .btn-overdrive {
            margin-top: 12px;
            width: 100%;
            background: #1D1D1D;
            border: 2px solid #F4A261;
            color: #F4A261;
            padding: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            cursor: pointer;
            position: relative;
            overflow: hidden;
        }

        .btn-overdrive::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(244, 162, 97, 0.05);
        }

        .overdrive-text {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            text-align: left;
        }

        .overdrive-text .main {
            font-weight: 900;
            font-size: 0.9rem;
            letter-spacing: 1px;
        }

        .overdrive-text .sub {
            font-size: 0.6rem;
            opacity: 0.8;
        }

        .overdrive-active-display {
            margin-top: 8px;
            text-align: center;
            background: rgba(244, 162, 97, 0.1);
            border: 1px solid #F4A261;
            padding: 4px;
            color: #F4A261;
            font-size: 0.7rem;
            display: flex;
            flex-direction: column;
            gap: 2px;
        }

        .blink {
            animation: blink 1s step-end infinite;
        }

        @keyframes blink {
            50% { opacity: 0; }
        }

        .timer {
            font-weight: 700;
        }
      `}</style>
        </div>
    );
};
