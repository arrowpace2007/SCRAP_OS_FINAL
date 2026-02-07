"use client";

import { FC, useState } from "react";
import { GameState } from "@/lib/gameConfig";
import { CoreUnit } from "@/components/CoreUnit";
import { HowToPlayModal } from "@/components/HowToPlayModal";
import { IconBattery, IconGraph, IconStorage, IconBolt } from "@/components/TechnicalIcons";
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

    const bufferPercent = Math.min((gameState.currentCoins / levelConfig.capacity) * 100, 100);

    return (
        <div className="lab-section">
            {/* 1. Header */}
            <header className="top-header">
                <div className="brand">
                    <h1 className="logo">SCRAP.OS</h1>
                    <span className="version">SYSTEM V.1.0</span>
                </div>
                <div className="balance-display">
                    <span className="balance-label">OPERATOR BALANCE</span>
                    <div className="balance-value">
                        <span className="amount">{gameState.totalCoins.toFixed(2)}</span>
                        <span className="pts-badge">PTS</span>
                    </div>
                </div>
            </header>

            {/* 2. Server Restoration Bar */}
            <div className="restoration-panel">
                <div className="restoration-header">
                    <span>SERVER RESTORATION</span>
                    <span>42%</span>
                </div>
                <div className="restoration-track">
                    <div className="restoration-fill" style={{ width: '42%' }}></div>
                </div>
            </div>

            {/* 3. Stats Row */}
            <div className="stats-row">
                <div className="stat-item">
                    <IconBattery size={24} />
                    <span className="stat-label">POWER CELL</span>
                    <span className="stat-value">{gameState.isAwake ? `${(gameState.wakeTimeRemaining / 60).toFixed(0)}m` : '0m'}</span>
                </div>
                <div className="stat-item">
                    <IconGraph size={24} />
                    <span className="stat-label">OVERCLOCK</span>
                    <span className="stat-value">{levelConfig.coinRate}/S</span>
                </div>
                <div className="stat-item">
                    <IconStorage size={24} />
                    <span className="stat-label">BUFFER</span>
                    <span className="stat-value">{levelConfig.capacity}</span>
                </div>
                <button className="help-btn" onClick={() => setShowHowToPlay(true)}>?</button>
            </div>

            {/* 4. Main Machine Panel */}
            <div className="machine-panel">
                <div className="panel-status-row">
                    <div className="status-block">
                        <span className="status-label">SYSTEM STATUS</span>
                        <div className="status-value">
                            <span className={`status-dot ${gameState.isAwake ? 'online' : 'offline'}`}></span>
                            <span className="status-text">{gameState.isAwake ? 'ONLINE' : 'OFFLINE'}</span>
                        </div>
                    </div>
                    <div className="status-block right">
                        <span className="status-label">POWER STATUS</span>
                        <div className="status-value">
                            <IconBattery size={16} />
                            <span className="status-text">{gameState.isAwake ? 'ACTIVE' : 'DRAINED'}</span>
                        </div>
                    </div>
                </div>

                {/* Robot Frame - UNCHANGED */}
                <div className="robot-frame">
                    <div className="robot-label">{gameState.isAwake ? '● ONLINE' : '● OFFLINE'}</div>
                    <CoreUnit
                        isAwake={gameState.isAwake}
                        currentCoins={gameState.currentCoins}
                        capacity={levelConfig.capacity}
                        isOverdriveActive={gameState.overdriveEndTime ? gameState.overdriveEndTime > Date.now() : false}
                    />
                </div>

                {/* Capacity Meter */}
                <div className="capacity-meter">
                    <div className="meter-header">
                        <span>EXT. CAPACITY</span>
                        <span>{bufferPercent.toFixed(0)}%</span>
                    </div>
                    <div className="meter-track">
                        <div className="meter-fill" style={{ width: `${bufferPercent}%` }}></div>
                        <div className="meter-empty" style={{ width: `${100 - bufferPercent}%` }}></div>
                    </div>
                </div>

                <div className="buffer-footer">
                    <span>BUFFER: {gameState.currentCoins.toFixed(2)}/{levelConfig.capacity.toFixed(2)} PTS</span>
                    <span>{bufferPercent.toFixed(0)}%</span>
                </div>
            </div>

            {/* 5. Control Panel */}
            {gameState.isAwake ? (
                <button
                    className="btn-primary extract-btn"
                    disabled={gameState.currentCoins <= 0}
                    onClick={() => setShowClaimModal(true)}
                >
                    EXTRACT TO WALLET
                </button>
            ) : (
                <div className="alert-panel">
                    <h2 className="alert-title">POWER CELL DRAINED</h2>
                    <p className="alert-subtitle">SYSTEM OFFLINE • RECHARGE REQUIRED</p>
                    <div className="alert-actions">
                        <button className="btn-watch-ad" onClick={() => onWakeUp('ad')}>
                            <IconBolt size={16} />WATCH AD
                        </button>
                        <button className="btn-pay-fee" onClick={() => onWakeUp('coins')}>
                            <span>PAY</span>
                            <span>RECHARGE</span>
                            <span>FEE</span>
                            <span className="fee-amount">{gameState.level * 10} PTS</span>
                        </button>
                    </div>
                </div>
            )}

            {/* 6. Overclock (Optional) */}
            {onOverdrive && gameState.isAwake && (!gameState.overdriveEndTime || gameState.overdriveEndTime <= Date.now()) && (
                <button className="btn-overclock" onClick={onOverdrive}>
                    <IconBolt size={16} /> ACTIVATE OVERCLOCK (2X)
                </button>
            )}
            {gameState.overdriveEndTime && gameState.overdriveEndTime > Date.now() && (
                <div className="overclock-active">
                    OVERCLOCK ACTIVE // 200% EFFICIENCY
                </div>
            )}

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
                    padding: 12px 8px 100px 8px;
                }

                /* --- HEADER --- */
                .top-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                }
                .logo {
                    font-family: var(--font-poster);
                    font-size: 1.8rem;
                    font-style: italic;
                    color: var(--color-ink);
                    margin: 0;
                    line-height: 1;
                }
                .version {
                    font-family: var(--font-mono);
                    font-size: 0.65rem;
                    color: #E87A00;
                    font-weight: bold;
                    letter-spacing: 1px;
                }
                .balance-display {
                    text-align: right;
                }
                .balance-label {
                    font-family: var(--font-mono);
                    font-size: 0.55rem;
                    color: #888;
                    letter-spacing: 0.5px;
                    display: block;
                }
                .balance-value {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                }
                .amount {
                    font-family: var(--font-poster);
                    font-size: 1.4rem;
                    line-height: 1;
                }
                .pts-badge {
                    background: var(--color-ink);
                    color: white;
                    font-family: var(--font-mono);
                    font-size: 0.55rem;
                    padding: 2px 4px;
                    font-weight: bold;
                }

                /* --- RESTORATION BAR --- */
                .restoration-panel {
                    background: #F5F0E6;
                    border: 1px solid #DDD;
                    padding: 8px 12px;
                }
                .restoration-header {
                    display: flex;
                    justify-content: space-between;
                    font-family: var(--font-mono);
                    font-size: 0.65rem;
                    font-weight: bold;
                    color: #555;
                    margin-bottom: 6px;
                }
                .restoration-track {
                    height: 12px;
                    background: #E0DDD5;
                    overflow: hidden;
                }
                .restoration-fill {
                    height: 100%;
                    background: linear-gradient(90deg, #E87A00, #F5A524);
                }

                /* --- STATS ROW --- */
                .stats-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 0 4px;
                }
                .stat-item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 2px;
                    color: #888;
                }
                .stat-label {
                    font-family: var(--font-mono);
                    font-size: 0.5rem;
                    color: #AAA;
                    letter-spacing: 0.5px;
                }
                .stat-value {
                    font-family: var(--font-mono);
                    font-size: 0.8rem;
                    font-weight: bold;
                    color: var(--color-ink);
                }
                .help-btn {
                    width: 36px;
                    height: 36px;
                    background: #F5C518;
                    border: 2px solid var(--color-ink);
                    font-family: var(--font-poster);
                    font-size: 1.2rem;
                    cursor: pointer;
                }

                /* --- MACHINE PANEL --- */
                .machine-panel {
                    background: white;
                    border: 2px solid var(--color-ink);
                    padding: 12px;
                }
                .panel-status-row {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 12px;
                }
                .status-block { }
                .status-block.right { text-align: right; }
                .status-label {
                    font-family: var(--font-mono);
                    font-size: 0.55rem;
                    color: #999;
                    letter-spacing: 1px;
                    display: block;
                    margin-bottom: 4px;
                }
                .status-value {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }
                .status-block.right .status-value {
                    justify-content: flex-end;
                }
                .status-dot {
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                }
                .status-dot.online { background: #06D6A0; }
                .status-dot.offline { background: #D93025; }
                .status-text {
                    font-family: var(--font-poster);
                    font-size: 1.1rem;
                }

                .robot-frame {
                    background: #D0D0D0;
                    border: 2px solid #888;
                    padding: 16px 8px;
                    position: relative;
                }
                .robot-label {
                    position: absolute;
                    top: 8px;
                    left: 8px;
                    font-family: var(--font-mono);
                    font-size: 0.6rem;
                    background: #444;
                    color: white;
                    padding: 2px 6px;
                }

                .capacity-meter {
                    margin-top: 12px;
                    background: white;
                    border: 1px solid #AAA;
                    padding: 6px;
                }
                .meter-header {
                    display: flex;
                    justify-content: space-between;
                    font-family: var(--font-mono);
                    font-size: 0.6rem;
                    color: #666;
                    margin-bottom: 4px;
                }
                .meter-track {
                    display: flex;
                    height: 14px;
                    border: 1px solid #888;
                    background: #EEE;
                }
                .meter-fill {
                    height: 100%;
                    background: repeating-linear-gradient(
                        -45deg,
                        #D93025,
                        #D93025 4px,
                        #B02020 4px,
                        #B02020 8px
                    );
                }
                .meter-empty {
                    height: 100%;
                    background: #EEE;
                }

                .buffer-footer {
                    display: flex;
                    justify-content: space-between;
                    font-family: var(--font-poster);
                    font-size: 0.9rem;
                    margin-top: 8px;
                }

                /* --- BUTTONS --- */
                .btn-primary {
                    width: 100%;
                    padding: 16px;
                    background: var(--color-ink);
                    color: white;
                    border: none;
                    font-family: var(--font-poster);
                    font-size: 1.1rem;
                    cursor: pointer;
                }
                .btn-primary:disabled {
                    background: #CCC;
                    cursor: not-allowed;
                }

                /* Alert Panel (when offline) */
                .alert-panel {
                    background: #D93025;
                    color: white;
                    padding: 16px;
                }
                .alert-title {
                    font-family: var(--font-poster);
                    font-size: 1.3rem;
                    margin: 0 0 4px 0;
                }
                .alert-subtitle {
                    font-family: var(--font-mono);
                    font-size: 0.7rem;
                    opacity: 0.9;
                    margin: 0 0 16px 0;
                }
                .alert-actions {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 12px;
                }
                .btn-watch-ad {
                    background: white;
                    color: var(--color-ink);
                    border: none;
                    padding: 12px;
                    font-family: var(--font-poster);
                    font-size: 0.9rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 6px;
                    cursor: pointer;
                }
                .btn-pay-fee {
                    background: transparent;
                    border: 2px solid white;
                    color: white;
                    padding: 8px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    font-family: var(--font-poster);
                    font-size: 0.7rem;
                    cursor: pointer;
                }
                .fee-amount {
                    font-size: 0.9rem;
                    margin-top: 4px;
                }

                /* Overclock */
                .btn-overclock {
                    width: 100%;
                    padding: 12px;
                    background: #FFF8E7;
                    border: 2px solid var(--color-ink);
                    font-family: var(--font-poster);
                    font-size: 0.9rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    cursor: pointer;
                }
                .overclock-active {
                    background: #F5A524;
                    color: white;
                    padding: 10px;
                    text-align: center;
                    font-family: var(--font-mono);
                    font-size: 0.75rem;
                    font-weight: bold;
                }
            `}</style>
        </div>
    );
};
