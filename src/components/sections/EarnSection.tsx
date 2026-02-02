"use client";

import { FC, useState } from "react";
import { GameState, LEVEL_CONFIG } from "@/lib/gameConfig";
import { ProbabilityModule } from "@/components/ProbabilityModule";
import { IconTicket } from "@/components/Icons";

interface EarnSectionProps {
    gameState: GameState;
    onSpin: (reward: { type: "coins" | "wakeup" | "ticket"; amount?: number }) => void;
    onBeforeSpin?: () => Promise<boolean>;
    onClaimStreak: () => void;
    onOpenChest: () => void;
}

// Streak Rewards Configuration
const STREAK_REWARDS = [10, 20, 35, 50, 75, 100, 200];

export const EarnSection: FC<EarnSectionProps> = ({
    gameState,
    onSpin,
    onBeforeSpin,
    onClaimStreak,
    onOpenChest,
}) => {
    const SPIN_COOLDOWN = 3 * 60;
    const CHEST_COOLDOWN = 24 * 60 * 60 * 1000; // 24 hours in ms

    const spinCooldownRemaining = Math.max(
        0,
        SPIN_COOLDOWN - (Date.now() - gameState.spinWheelLastUsed) / 1000
    );
    const canSpin = spinCooldownRemaining <= 0;

    // Streak Logic - with null safety for existing users
    const today = new Date().toISOString().split('T')[0];
    const streak = gameState.streak || { currentDay: 0, lastClaimDate: '' };
    const canClaimStreak = streak.lastClaimDate !== today;
    const currentStreakDay = streak.currentDay || 0;
    const nextReward = STREAK_REWARDS[Math.min(currentStreakDay, 6)];

    // Chest Logic
    const chestCooldownRemaining = Math.max(0,
        CHEST_COOLDOWN - (Date.now() - (gameState.lastChestOpenTime || 0))
    );
    const canOpenChest = chestCooldownRemaining <= 0;

    const formatChestCooldown = () => {
        const hours = Math.floor(chestCooldownRemaining / (60 * 60 * 1000));
        const mins = Math.floor((chestCooldownRemaining % (60 * 60 * 1000)) / (60 * 1000));
        return `${hours}H ${mins}M`;
    };

    return (
        <div className="earn-section">
            <h1 className="header-large">ARCADE</h1>
            <p className="subtitle">REWARD TERMINAL // V.1.0</p>

            {/* Daily Streak Panel */}
            <div className="panel streak-panel">
                <div className="panel-header">
                    <span>DAILY STREAK</span>
                    <span className="streak-counter">DAY {currentStreakDay}/7</span>
                </div>

                <div className="streak-days">
                    {STREAK_REWARDS.map((reward, index) => (
                        <div
                            key={index}
                            className={`streak-day ${index < currentStreakDay ? 'claimed' : ''} ${index === currentStreakDay ? 'current' : ''}`}
                        >
                            <span className="day-num">{index + 1}</span>
                            <span className="day-reward">{reward}</span>
                        </div>
                    ))}
                </div>

                <button
                    className={`btn btn-full ${canClaimStreak ? 'btn-primary' : 'btn-disabled'}`}
                    onClick={onClaimStreak}
                    disabled={!canClaimStreak}
                >
                    {canClaimStreak ? `CLAIM DAY ${currentStreakDay + 1} (+${nextReward} PTS)` : 'ALREADY CLAIMED TODAY'}
                </button>
            </div>

            {/* Daily Secret Chest */}
            <div className="panel chest-panel">
                <div className="panel-header">
                    <span>SECRET CHEST</span>
                    <span className="chest-timer">{canOpenChest ? 'READY' : formatChestCooldown()}</span>
                </div>

                <div className="chest-content">
                    <div className="chest-icon">🎁</div>
                    <div className="chest-info">
                        <h3>DAILY MYSTERY BOX</h3>
                        <p>Check out our partner offer to unlock!</p>
                    </div>
                </div>

                <button
                    className={`btn btn-full ${canOpenChest ? 'btn-action' : 'btn-disabled'}`}
                    onClick={onOpenChest}
                    disabled={!canOpenChest}
                    style={canOpenChest ? { background: '#F4A261', color: '#1D1D1D' } : {}}
                >
                    {canOpenChest ? 'OPEN CHEST (+50 PTS)' : `COOLDOWN: ${formatChestCooldown()}`}
                </button>
            </div>

            {/* Spin Wheel */}
            <div className="panel">
                <ProbabilityModule
                    onSpin={onSpin}
                    canSpin={canSpin}
                    cooldownRemaining={spinCooldownRemaining}
                    onBeforeSpin={onBeforeSpin}
                />
            </div>

            {/* Ad Skip Tickets Display */}
            {gameState.adSkipTickets > 0 && (
                <div className="ticket-display">
                    <IconTicket size={20} />
                    <span>AD SKIP TICKETS: {gameState.adSkipTickets}</span>
                </div>
            )}

            <style jsx>{`
                .earn-section {
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                }

                .header-large {
                    font-size: 3rem;
                    font-weight: 900;
                    line-height: 0.9;
                    letter-spacing: -2px;
                    color: #1D1D1D;
                    margin-bottom: 4px;
                }

                .subtitle {
                    font-family: var(--font-tech);
                    font-size: 0.7rem;
                    letter-spacing: 2px;
                    color: #8B8B8B;
                    border-bottom: 2px solid #1D1D1D;
                    padding-bottom: 16px;
                }

                .panel {
                    background: #F5F0E6;
                    border: 3px solid #1D1D1D;
                    padding: 16px;
                }

                .panel-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-family: var(--font-tech);
                    font-size: 0.7rem;
                    font-weight: 700;
                    letter-spacing: 1px;
                    margin-bottom: 16px;
                    padding-bottom: 8px;
                    border-bottom: 1px solid #E5E5E5;
                }

                .streak-counter {
                    background: #1D1D1D;
                    color: #F5F0E6;
                    padding: 4px 8px;
                    font-weight: 900;
                }

                .streak-days {
                    display: flex;
                    gap: 6px;
                    margin-bottom: 16px;
                }

                .streak-day {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    padding: 8px 4px;
                    background: #E5E5E5;
                    border: 2px solid #CCC;
                    font-size: 0.65rem;
                }

                .streak-day.claimed {
                    background: #2A9D8F;
                    border-color: #1D1D1D;
                    color: white;
                }

                .streak-day.current {
                    background: #F4A261;
                    border-color: #1D1D1D;
                    transform: scale(1.1);
                    font-weight: 900;
                }

                .day-num {
                    font-weight: 700;
                    margin-bottom: 2px;
                }

                .day-reward {
                    font-family: var(--font-mono);
                    font-size: 0.6rem;
                }

                .chest-panel {
                    background: linear-gradient(135deg, #F5F0E6 0%, #E9C46A 100%);
                }

                .chest-content {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    margin-bottom: 16px;
                }

                .chest-icon {
                    font-size: 3rem;
                    animation: shake 2s infinite;
                }

                @keyframes shake {
                    0%, 100% { transform: rotate(0deg); }
                    25% { transform: rotate(-5deg); }
                    75% { transform: rotate(5deg); }
                }

                .chest-info h3 {
                    font-family: var(--font-header);
                    font-size: 1rem;
                    font-weight: 900;
                    margin-bottom: 4px;
                }

                .chest-info p {
                    font-size: 0.75rem;
                    color: #666;
                }

                .chest-timer {
                    background: #E63946;
                    color: white;
                    padding: 4px 8px;
                    font-weight: 900;
                }

                .btn-disabled {
                    background: #CCC;
                    color: #888;
                    cursor: not-allowed;
                }

                .ticket-display {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    padding: 12px;
                    background: #F4A261;
                    border: 2px solid #1D1D1D;
                    font-family: var(--font-mono);
                    font-size: 0.8rem;
                    font-weight: 700;
                }
            `}</style>
        </div>
    );
};
