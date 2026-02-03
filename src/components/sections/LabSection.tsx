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

    const isOverdriveActive = gameState.overdriveEndTime ? gameState.overdriveEndTime > Date.now() : false;
    const currentSpeed = levelConfig.coinRate * (isOverdriveActive ? 2 : 1);

    return (
        <div className="terminal-section">
            {/* Header with Balance */}
            <header className="terminal-header">
                <div className="brand-group">
                    <h1 className="display-header display-header--lowercase stagger-in stagger-1">scrap.os</h1>
                    <span className="ui-label">system v.1.0</span>
                </div>
                <div className="balance-group">
                    <span className="ui-label">operator balance</span>
                    <div className="terminal-data terminal-data--large">
                        {gameState.totalCoins.toFixed(2)} <span className="text-yellow">pts</span>
                    </div>
                </div>
            </header>

            {/* Professional Bento Grid - 2x2 Layout */}
            <div className="bento-container">
                {/* Top Left: System Status (Wide Card) */}
                <div className="bento-card bento-card--double bento-card--primary stagger-in stagger-2">
                    <div className="card-header-row">
                        <div className="status-group">
                            <span className="ui-label ui-label--uppercase">system status</span>
                            <div className="status-indicator">
                                <span className={`status-icon ${gameState.isAwake ? "status-online" : "status-offline"}`}></span>
                                <span className="terminal-data terminal-data--small">
                                    {gameState.isAwake ? "online" : "offline"}
                                </span>
                            </div>
                        </div>
                        <div className="status-group">
                            <span className="ui-label ui-label--uppercase">power cell</span>
                            <div className="terminal-data terminal-data--small">
                                <IconBattery size={16} />
                                {gameState.isAwake ? `${(gameState.wakeTimeRemaining / 60).toFixed(1)}m` : "drained"}
                            </div>
                        </div>
                    </div>

                    {/* System Metrics Grid */}
                    <div className="metrics-grid">
                        <div className="metric-card">
                            <IconGraph size={24} />
                            <span className="ui-label">overclock</span>
                            <div className="terminal-data">{currentSpeed.toFixed(3)}/s</div>
                        </div>
                        <div className="metric-card">
                            <IconStorage size={24} />
                            <span className="ui-label">buffer</span>
                            <div className="terminal-data">{levelConfig.capacity}</div>
                        </div>
                        <div className="metric-card">
                            <IconBattery size={24} />
                            <span className="ui-label">power</span>
                            <div className="terminal-data">{Math.floor(gameState.wakeTimeRemaining / 60)}m</div>
                        </div>
                    </div>
                </div>

                {/* Top Right: Help Button Card */}
                <button
                    className="bento-card bento-card--data help-card stagger-in stagger-3"
                    onClick={() => setShowHowToPlay(true)}
                >
                    <div className="help-icon">?</div>
                    <span className="ui-label">help guide</span>
                </button>

                {/* Bottom Left: Core Display */}
                <div className="bento-card shape-square stagger-in stagger-4">
                    <CoreUnit
                        isAwake={gameState.isAwake}
                        currentCoins={gameState.currentCoins}
                        capacity={levelConfig.capacity}
                        isOverdriveActive={isOverdriveActive}
                    />
                    <div className="buffer-status">
                        <span className="ui-label">buffer: {gameState.currentCoins.toFixed(2)}/{levelConfig.capacity.toFixed(2)} pts</span>
                        <span className="ui-label">{Math.floor((gameState.currentCoins / levelConfig.capacity) * 100)}%</span>
                    </div>
                </div>

                {/* Bottom Right: Protocol Controls */}
                <div className={`bento-card ${gameState.isAwake ? "bento-card--primary" : "bento-card--alert"} stagger-in stagger-5`}>
                    {gameState.isAwake ? (
                        <div className="protocol-controls">
                            <div className="protocol-header-row">
                                <h3 className="section-header" style={{ fontSize: "1.2rem", margin: 0 }}>
                                    <span className="blink pulse" style={{ display: "inline-block", width: "8px", height: "8px", background: "var(--status-teal)", borderRadius: "50%", marginRight: "8px" }}></span>
                                    mining protocol
                                </h3>
                                <div className="terminal-data terminal-data--small text-teal">
                                    {currentSpeed.toFixed(3)}/s
                                </div>
                            </div>

                            <div className="data-display">
                                <span className="ui-label">accumulated resources</span>
                                <div className="terminal-data terminal-data--large">
                                    {gameState.currentCoins.toFixed(3)} <span className="text-yellow">pts</span>
                                </div>
                            </div>

                            <button
                                className="btn-hazard"
                                onClick={() => setShowClaimModal(true)}
                                disabled={gameState.currentCoins <= 0}
                            >
                                initiate transfer
                            </button>

                            {/* Overdrive Button */}
                            {onOverdrive && (!gameState.overdriveEndTime || gameState.overdriveEndTime <= Date.now()) && (
                                <button className="btn-steel btn-steel--yellow" onClick={onOverdrive} style={{ marginTop: "var(--space-sm)", width: "100%", display: "flex", alignItems: "center", gap: "var(--space-sm)", justifyContent: "center" }}>
                                    <span>🚀</span>
                                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                                        <span className="ui-label--bold" style={{ color: "inherit", textTransform: "uppercase" }}>engage overdrive</span>
                                        <span className="ui-label" style={{ color: "inherit", opacity: 0.8, fontSize: "0.65rem" }}>boost output 2x</span>
                                    </div>
                                </button>
                            )}

                            {/* Active Overdrive Display */}
                            {gameState.overdriveEndTime && gameState.overdriveEndTime > Date.now() && (
                                <div className="glass-card" style={{ marginTop: "var(--space-sm)", padding: "var(--space-sm)", textAlign: "center", background: "rgba(244, 162, 97, 0.1)", border: "1px solid var(--status-yellow)" }}>
                                    <span className="ui-label--bold blink" style={{ color: "var(--status-yellow)" }}>⚡ overdrive engaged ⚡</span>
                                    <div className="terminal-data terminal-data--small" style={{ color: "var(--status-yellow)", marginTop: "4px" }}>
                                        {((gameState.overdriveEndTime - Date.now()) / 1000 / 60).toFixed(0)}m remaining
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="offline-controls">
                            <h3 className="section-header text-white" style={{ margin: 0 }}>power cell drained</h3>
                            <p className="ui-label" style={{ color: "rgba(255,255,255,0.8)", marginTop: "var(--space-xs)" }}>system offline • recharge required</p>

                            <div className="recharge-buttons">
                                <button className="btn-steel" onClick={() => onWakeUp("ad")} style={{ flex: 1.2 }}>
                                    <span style={{ marginRight: "8px" }}>⚡</span>
                                    watch ad
                                </button>
                                <button className="btn-steel" onClick={() => onWakeUp("coins")} style={{ flex: 1, display: "flex", flexDirection: "column", padding: "var(--space-sm)" }}>
                                    <span className="ui-label" style={{ color: "inherit" }}>pay recharge fee</span>
                                    <span className="terminal-data terminal-data--small" style={{ color: "inherit" }}>{(gameState.level * 10).toFixed(0)} pts</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Modals */}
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
                .terminal-section {
                    padding: var(--space-lg);
                    max-width: 1200px;
                    margin: 0 auto;
                }

                .terminal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    padding-bottom: var(--space-md);
                    border-bottom: 3px solid var(--material-steel);
                    margin-bottom: var(--space-lg);
                }

                .brand-group {
                    display: flex;
                    flex-direction: column;
                    gap: var(--space-xs);
                }

                .balance-group {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-end;
                    gap: var(--space-xs);
                }

                /* Card Header Row */
                .card-header-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: var(--space-md);
                }

                .status-group {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }

                .status-indicator {
                    display: flex;
                    align-items: center;
                    gap: var(--space-xs);
                }

                .status-icon {
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    display: inline-block;
                }

                .status-online {
                    background: var(--status-teal);
                    box-shadow: 0 0 8px var(--status-teal);
                }

                .status-offline {
                    background: var(--status-red);
                    box-shadow: 0 0 8px var(--status-red);
                }

                /* Metrics Grid */
                .metrics-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: var(--space-sm);
                }

                .metric-card {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 4px;
                    padding: var(--space-sm);
                    background: var(--neutral-200);
                    border-radius: var(--radius-sm);
                    border: 2px solid var(--material-steel);
                }

                /* Help Card */
                .help-card {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: var(--space-xs);
                    cursor: pointer;
                    transition: all var(--transition-fast);
                    background: var(--status-yellow) !important;
                    border-color: var(--material-steel) !important;
                }

                .help-card:hover {
                    transform: translateY(-2px) scale(1.05);
                }

                .help-icon {
                    width: 48px;
                    height: 48px;
                    border-radius: 50%;
                    background: var(--material-steel);
                    color: var(--status-yellow);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-family: var(--font-display);
                    font-weight: var(--weight-black);
                    font-size: 2rem;
                }

                /* Buffer Status */
                .buffer-status {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-top: var(--space-sm);
                    padding-top: var(--space-sm);
                    border-top: 2px solid var(--neutral-300);
                }

                /* Protocol Controls */
                .protocol-controls,
                .offline-controls {
                    display: flex;
                    flex-direction: column;
                    gap: var(--space-md);
                }

                .protocol-header-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .data-display {
                    background: var(--neutral-200);
                    border: 2px inset var(--neutral-300);
                    border-radius: var(--radius-sm);
                    padding: var(--space-md);
                    display: flex;
                    flex-direction: column;
                    gap: var(--space-xs);
                }

                .recharge-buttons {
                    display: flex;
                    gap: var(--space-sm);
                    margin-top: var(--space-md);
                }

                /* Responsive */
                @media (max-width: 768px) {
                    .terminal-section {
                        padding: var(--space-md);
                    }

                    .terminal-header {
                        flex-direction: column;
                        gap: var(--space-md);
                        align-items: flex-start;
                    }

                    .balance-group {
                        align-items: flex-start;
                    }

                    .metrics-grid {
                        grid-template-columns: 1fr;
                    }

                    .recharge-buttons {
                        flex-direction: column;
                    }
                }
            `}</style>
        </div>
    );
};
