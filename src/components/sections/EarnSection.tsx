"use client";

import { FC, useState } from "react";
import { GameState, STREAK_REWARDS_30 } from "@/lib/gameConfig";
import { ProbabilityModule } from "@/components/ProbabilityModule";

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
    const CHEST_COOLDOWN = 24 * 60 * 60 * 1000;

    const spinCooldownRemaining = Math.max(
        0,
        SPIN_COOLDOWN - (Date.now() - gameState.spinWheelLastUsed) / 1000
    );
    const canSpin = spinCooldownRemaining <= 0;

    const today = new Date().toISOString().split('T')[0];
    const streak = gameState.streak || { currentDay: 0, lastClaimDate: '' };
    const canClaimStreak = streak.lastClaimDate !== today;
    const currentStreakDay = streak.currentDay || 0;

    const currentWeek = Math.floor(currentStreakDay / 7);
    const [displayWeek, setDisplayWeek] = useState(currentWeek);
    const weekStart = displayWeek * 7;
    const weekDays = STREAK_REWARDS_30.slice(weekStart, weekStart + 7);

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
            {/* Header */}
            <header className="section-header">
                <h1 className="title">ARCADE</h1>
                <p className="subtitle">REWARD TERMINAL // V.1.0</p>
            </header>

            {/* Daily Streak Panel */}
            <div className="panel">
                <div className="panel-header">
                    <span>DAILY STREAK</span>
                    <span className="badge">DAY {currentStreakDay + 1}/30</span>
                </div>

                <div className="week-tabs">
                    {[0, 1, 2, 3, 4].map(week => (
                        <button
                            key={week}
                            className={`week-tab ${displayWeek === week ? 'active' : ''}`}
                            onClick={() => setDisplayWeek(week)}
                        >
                            W{week + 1}
                        </button>
                    ))}
                </div>

                <div className="days-grid">
                    {weekDays.map((reward, index) => {
                        const dayNum = weekStart + index;
                        const isClaimed = dayNum < currentStreakDay;
                        const isCurrent = dayNum === currentStreakDay;

                        return (
                            <div
                                key={dayNum}
                                className={`day-cell ${isClaimed ? 'claimed' : ''} ${isCurrent ? 'current' : ''}`}
                            >
                                <span className="day-num">{dayNum + 1}</span>
                                <span className="day-reward">{reward}</span>
                            </div>
                        );
                    })}
                </div>

                <button
                    className={`btn-claim ${canClaimStreak ? '' : 'disabled'}`}
                    onClick={() => onClaimStreak()}
                    disabled={!canClaimStreak}
                >
                    {canClaimStreak ? `CLAIM DAY ${currentStreakDay + 1}` : 'ALREADY CLAIMED TODAY'}
                </button>
            </div>

            {/* Secret Chest Panel */}
            <div className="panel">
                <div className="panel-header">
                    <span>SECRET CHEST</span>
                    <span className={`badge ${canOpenChest ? 'ready' : ''}`}>
                        {canOpenChest ? 'READY' : 'LOCKED'}
                    </span>
                </div>

                <div className="chest-row">
                    <div className="chest-icon">🎁</div>
                    <div className="chest-info">
                        <h3>DAILY MYSTERY BOX</h3>
                        <p>Check out our partner offer to unlock!</p>
                    </div>
                </div>

                <button
                    className={`btn-orange ${canOpenChest ? '' : 'disabled'}`}
                    onClick={onOpenChest}
                    disabled={!canOpenChest}
                >
                    {canOpenChest ? 'OPEN CHEST (+50 PTS)' : `COOLDOWN: ${formatChestCooldown()}`}
                </button>
            </div>

            {/* Spin Wheel Panel */}
            <div className="panel wheel-panel">
                <div className="panel-header no-border">
                    <span>KINETIC PROBABILITY</span>
                    <span className="badge-text">{canSpin ? 'READY' : 'COOLING'}</span>
                </div>
                <div className="wheel-container">
                    <ProbabilityModule
                        onSpin={onSpin}
                        canSpin={canSpin}
                        cooldownRemaining={spinCooldownRemaining}
                        onBeforeSpin={onBeforeSpin}
                    />
                </div>
            </div>

            <style jsx>{`
                .earn-section {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                    padding: 12px 8px 100px 8px;
                }

                /* Header */
                .section-header {
                    margin-bottom: 4px;
                }
                .title {
                    font-family: var(--font-poster);
                    font-size: 2.2rem;
                    font-style: italic;
                    color: var(--color-ink);
                    margin: 0;
                    line-height: 1;
                }
                .subtitle {
                    font-family: var(--font-mono);
                    font-size: 0.65rem;
                    color: #888;
                    letter-spacing: 1px;
                    margin: 4px 0 0 0;
                }

                /* Panels */
                .panel {
                    background: white;
                    border: 1px solid #E0E0E0;
                    padding: 16px;
                }
                .panel-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-family: var(--font-mono);
                    font-size: 0.65rem;
                    font-weight: bold;
                    color: #555;
                    letter-spacing: 0.5px;
                    padding-bottom: 12px;
                    border-bottom: 1px solid #EEE;
                    margin-bottom: 12px;
                }
                .panel-header.no-border {
                    border-bottom: none;
                    margin-bottom: 0;
                }
                .badge {
                    background: var(--color-ink);
                    color: white;
                    padding: 3px 8px;
                    font-size: 0.6rem;
                }
                .badge.ready {
                    background: #D93025;
                }
                .badge-text {
                    color: #888;
                }

                /* Week Tabs */
                .week-tabs {
                    display: flex;
                    gap: 8px;
                    margin-bottom: 12px;
                }
                .week-tab {
                    flex: 1;
                    padding: 10px 4px;
                    border: 1px solid #DDD;
                    background: white;
                    font-family: var(--font-mono);
                    font-size: 0.75rem;
                    font-weight: bold;
                    color: #888;
                    cursor: pointer;
                }
                .week-tab.active {
                    background: var(--color-ink);
                    color: white;
                    border-color: var(--color-ink);
                }

                /* Days Grid */
                .days-grid {
                    display: grid;
                    grid-template-columns: repeat(7, 1fr);
                    gap: 6px;
                    margin-bottom: 16px;
                }
                .day-cell {
                    border: 1px solid #DDD;
                    background: white;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 8px 2px;
                }
                .day-cell.claimed {
                    background: #D93025;
                    border-color: #D93025;
                    color: white;
                }
                .day-cell.current {
                    border: 2px solid #D93025;
                    background: #FFF5F5;
                }
                .day-num {
                    font-family: var(--font-poster);
                    font-size: 0.9rem;
                    line-height: 1;
                }
                .day-reward {
                    font-family: var(--font-mono);
                    font-size: 0.6rem;
                    opacity: 0.8;
                }

                /* Buttons */
                .btn-claim {
                    width: 100%;
                    padding: 14px;
                    background: #E0E0E0;
                    border: none;
                    font-family: var(--font-poster);
                    font-size: 1rem;
                    color: #888;
                    cursor: pointer;
                }
                .btn-claim:not(.disabled) {
                    background: var(--color-ink);
                    color: white;
                }

                .btn-orange {
                    width: 100%;
                    padding: 14px;
                    background: #F5A524;
                    border: none;
                    font-family: var(--font-poster);
                    font-size: 1rem;
                    color: var(--color-ink);
                    cursor: pointer;
                }
                .btn-orange.disabled {
                    background: #E0E0E0;
                    color: #888;
                    cursor: not-allowed;
                }

                /* Chest */
                .chest-row {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    margin-bottom: 16px;
                }
                .chest-icon {
                    font-size: 2.5rem;
                }
                .chest-info h3 {
                    font-family: var(--font-poster);
                    font-size: 1rem;
                    margin: 0 0 4px 0;
                }
                .chest-info p {
                    font-family: var(--font-body);
                    font-size: 0.8rem;
                    color: #666;
                    margin: 0;
                }

                /* Wheel */
                .wheel-panel {
                    padding-bottom: 24px;
                }
                .wheel-container {
                    display: flex;
                    justify-content: center;
                    padding: 16px 0;
                }
            `}</style>
        </div>
    );
};
