"use client";

import { FC, useState } from "react";
import { GameState, LEVEL_CONFIG, STREAK_REWARDS_30 } from "@/lib/gameConfig";
import { ProbabilityModule } from "@/components/ProbabilityModule";
import { IconTicket } from "@/components/Icons";

interface EarnSectionProps {
    gameState: GameState;
    onSpin: (reward: { type: "coins" | "wakeup" | "ticket"; amount?: number }) => void;
    onBeforeSpin?: () => Promise<boolean>;
    onClaimStreak: () => void;
    onOpenChest: () => void;
}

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

    // Streak Logic - 30 days with null safety
    const today = new Date().toISOString().split('T')[0];
    const streak = gameState.streak || { currentDay: 0, lastClaimDate: '' };
    const canClaimStreak = streak.lastClaimDate !== today;
    const currentStreakDay = streak.currentDay || 0;

    // Calculate current week (1-5)
    const currentWeek = Math.floor(currentStreakDay / 7);
    const [displayWeek, setDisplayWeek] = useState(currentWeek);

    // Get days for current display week
    const weekStart = displayWeek * 7;
    const weekDays = STREAK_REWARDS_30.slice(weekStart, weekStart + 7);
    const nextReward = STREAK_REWARDS_30[Math.min(currentStreakDay, 29)];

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

            {/* Daily Streak Panel - 30 Days */}
            <div className="panel streak-panel">
                <div className="panel-header">
                    <span>DAILY STREAK</span>
                    <span className="streak-counter">DAY {currentStreakDay}/30</span>
                </div>

                {/* Week Selector */}
                <div className="week-selector">
                    {[0, 1, 2, 3, 4].map(week => (
                        <button
                            key={week}
                            className={`week-btn ${displayWeek === week ? 'active' : ''} ${week * 7 < currentStreakDay ? 'completed' : ''}`}
                            onClick={() => setDisplayWeek(week)}
                        >
                            W{week + 1}
                        </button>
                    ))}
                </div>

                <div className="streak-days">
                    {weekDays.map((reward, index) => {
                        const dayNum = weekStart + index;
                        return (
                            <div
                                key={dayNum}
                                className={`streak-day ${dayNum < currentStreakDay ? 'claimed' : ''} ${dayNum === currentStreakDay ? 'current' : ''}`}
                            >
                                <span className="day-num">{dayNum + 1}</span>
                                <span className="day-reward">{reward}</span>
                            </div>
                        );
                    })}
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
                    gap: 16px;
                    padding-bottom: 20px;
                }

                .header-large {
                    font-size: 2.5rem;
                    font-weight: 900;
                    line-height: 1;
                    letter-spacing: -1px;
                    color: #1D1D1D;
                    margin-bottom: 2px;
                }

                .subtitle {
                    font-family: var(--font-tech);
                    font-size: 0.65rem;
                    letter-spacing: 1.5px;
                    color: #888;
                    border-bottom: 1px solid #DDD;
                    padding-bottom: 12px;
                    margin-bottom: 4px;
                }

                .panel {
                    background: #F9F7F2;
                    border: 2px solid #1D1D1D;
                    padding: 16px;
                    border-radius: 4px;
                    box-shadow: 2px 2px 0px rgba(0,0,0,0.1);
                }

                .panel-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-family: var(--font-tech);
                    font-size: 0.7rem;
                    font-weight: 700;
                    letter-spacing: 0.5px;
                    margin-bottom: 12px;
                    padding-bottom: 8px;
                    border-bottom: 1px solid #E5E5E5;
                    color: #444;
                }

                .streak-counter {
                    background: #1D1D1D;
                    color: #FFF;
                    padding: 2px 6px;
                    font-weight: 700;
                    font-size: 0.65rem;
                    border-radius: 2px;
                }

                /* Week Selector */
                .week-selector {
                    display: flex;
                    gap: 6px;
                    margin-bottom: 12px;
                }

                .week-btn {
                    flex: 1;
                    padding: 6px 8px;
                    font-size: 0.65rem;
                    font-weight: 700;
                    background: #EEE;
                    border: 1px solid #CCC;
                    border-radius: 4px;
                    cursor: pointer;
                    transition: all 0.2s;
                    color: #666;
                }

                .week-btn:hover {
                    background: #E5E5E5;
                }

                .week-btn.active {
                    background: #1D1D1D;
                    color: white;
                    border-color: #1D1D1D;
                }

                .week-btn.completed:not(.active) {
                    background: #2A9D8F;
                    color: white;
                    border-color: #2A9D8F;
                    opacity: 0.8;
                }

                /* Streak Days - Cleaner Look */
                .streak-days {
                    display: flex;
                    gap: 4px;
                    margin-bottom: 16px;
                }

                .streak-day {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 6px 2px;
                    background: #EEE;
                    border: 1px solid #CCC;
                    font-size: 0.65rem;
                    border-radius: 2px;
                    opacity: 0.7;
                    transition: all 0.2s;
                }

                .streak-day.claimed {
                    background: #2A9D8F;
                    border-color: #2A9D8F;
                    color: white;
                    opacity: 1;
                }

                .streak-day.current {
                    background: #F4A261;
                    border-color: #1D1D1D;
                    border-width: 2px;
                    transform: scale(1.05);
                    font-weight: 900;
                    opacity: 1;
                    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                    z-index: 1;
                }

                .day-num {
                    font-weight: 700;
                    margin-bottom: 2px;
                }

                .day-reward {
                    font-family: var(--font-mono);
                    font-size: 0.55rem;
                }

                /* Chest Panel Polish */
                .chest-panel {
                    background: linear-gradient(135deg, #FFF9E6 0%, #FFEFCA 100%);
                }

                .chest-content {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    margin-bottom: 16px;
                }

                .chest-icon {
                    font-size: 2.5rem;
                    animation: float 3s ease-in-out infinite;
                }

                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-5px); }
                }

                .chest-info h3 {
                    font-family: var(--font-header);
                    font-size: 1rem;
                    font-weight: 900;
                    margin-bottom: 2px;
                }

                .chest-info p {
                    font-size: 0.7rem;
                    color: #666;
                    line-height: 1.3;
                }

                .chest-timer {
                    background: #E63946;
                    color: white;
                    padding: 2px 6px;
                    font-weight: 700;
                    font-size: 0.65rem;
                    border-radius: 2px;
                }

                .btn-disabled {
                    background: #E0E0E0;
                    color: #999;
                    cursor: not-allowed;
                    border: 1px solid #CCC;
                }

                .ticket-display {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    padding: 10px;
                    background: #FFF;
                    border: 1px solid #E0E0E0;
                    border-radius: 8px;
                    font-family: var(--font-mono);
                    font-size: 0.75rem;
                    font-weight: 600;
                    color: #555;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
                }
            `}</style>
        </div>
    );
};
