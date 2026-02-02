"use client";

import { FC, useState } from "react";
import { STREAK_REWARDS_30, AD_MULTIPLIERS } from "@/lib/gameConfig";

interface DailyRewardModalProps {
    isOpen: boolean;
    currentStreakDay: number; // 0-29 (day index)
    onClaim: (multiplier: number) => void;
    onClose: () => void;
    playAd: () => Promise<boolean>;
}

export const DailyRewardModal: FC<DailyRewardModalProps> = ({
    isOpen,
    currentStreakDay,
    onClaim,
    onClose,
    playAd,
}) => {
    const [phase, setPhase] = useState<"grid" | "multiplier" | "complete">("grid");
    const [isLoading, setIsLoading] = useState(false);
    const [selectedMultiplier, setSelectedMultiplier] = useState(1);
    const [baseReward, setBaseReward] = useState(0);

    if (!isOpen) return null;

    const currentDayIndex = Math.min(currentStreakDay, 29);
    const todayReward = STREAK_REWARDS_30[currentDayIndex];
    const randomMultiplier = AD_MULTIPLIERS[Math.floor(Math.random() * AD_MULTIPLIERS.length)];

    const handleClaimClick = async () => {
        setIsLoading(true);
        setBaseReward(todayReward);

        // Play Ad
        const adWatched = await playAd();

        setIsLoading(false);
        if (adWatched) {
            setSelectedMultiplier(randomMultiplier);
            setPhase("multiplier");
        }
    };

    const handleTakeReward = () => {
        onClaim(1);
        setPhase("complete");
        setTimeout(onClose, 800);
    };

    const handleMultiplierClick = async () => {
        setIsLoading(true);
        const adWatched = await playAd();
        setIsLoading(false);

        if (adWatched) {
            onClaim(selectedMultiplier);
            setPhase("complete");
            setTimeout(onClose, 800);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <div className="header-titles">
                        <h2 className="title">SUPPLY LOG</h2>
                        <span className="subtitle">CYCLE 30-DAY // RECORD</span>
                    </div>
                    <div className="cycle-badge">
                        DAY {currentDayIndex + 1}/30
                    </div>
                </div>

                {phase === "grid" && (
                    <>
                        <div className="calendar-grid">
                            {STREAK_REWARDS_30.map((reward, index) => {
                                const isPast = index < currentDayIndex;
                                const isToday = index === currentDayIndex;
                                const isFuture = index > currentDayIndex;
                                const isMilestone = (index + 1) % 7 === 0 || index === 29;

                                return (
                                    <div
                                        key={index}
                                        className={`grid-cell ${isPast ? 'past' : ''} ${isToday ? 'today' : ''} ${isMilestone ? 'milestone' : ''}`}
                                    >
                                        <span className="cell-day">{index + 1}</span>
                                        {isPast ? (
                                            <span className="cell-icon">✓</span>
                                        ) : (
                                            <span className="cell-reward">{reward}</span>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="footer-action">
                            <div className="today-summary">
                                <span>TODAY'S SUPPLY:</span>
                                <span className="highlight-text">{todayReward} PTS</span>
                            </div>
                            <button
                                className={`btn-primary ${isLoading ? 'loading' : ''}`}
                                onClick={handleClaimClick}
                                disabled={isLoading}
                            >
                                {isLoading ? 'PROCESSING...' : 'SIGN & CLAIM'}
                            </button>
                        </div>
                    </>
                )}

                {phase === "multiplier" && (
                    <div className="overlay-screen">
                        <div className="system-msg">
                            <span className="blink">⚠️ SYSTEM OVERRIDE ⚠️</span>
                            <h3>SIGNAL BOOST AVAILABLE</h3>
                        </div>

                        <div className="boost-card">
                            <div className="boost-val">{selectedMultiplier}x</div>
                            <div className="boost-calc">
                                {baseReward} ➔ {Math.floor(baseReward * selectedMultiplier)} PTS
                            </div>
                        </div>

                        <div className="action-stack">
                            <button
                                className={`btn-primary btn-boost ${isLoading ? 'loading' : ''}`}
                                onClick={handleMultiplierClick}
                                disabled={isLoading}
                            >
                                {isLoading ? 'BOOSTING...' : `ACTIVATE BOOST`}
                            </button>
                            <button
                                className="btn-secondary"
                                onClick={handleTakeReward}
                                disabled={isLoading}
                            >
                                SKIP BOOST
                            </button>
                        </div>
                    </div>
                )}

                {phase === "complete" && (
                    <div className="success-state">
                        <div className="success-icon">✓</div>
                        <h2>LOG UPDATED</h2>
                        <p>SUPPLY SECURED</p>
                    </div>
                )}
            </div>

            <style jsx>{`
                .modal-overlay {
                    position: fixed;
                    top: 0; left: 0; right: 0; bottom: 0;
                    background: rgba(0, 0, 0, 0.9);
                    backdrop-filter: blur(5px);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                    animation: fadeIn 0.2s ease-out;
                }

                .modal-content {
                    background: #F5F0E6;
                    border: 3px solid #1D1D1D;
                    width: 90%;
                    max-width: 400px;
                    max-height: 90vh;
                    display: flex;
                    flex-direction: column;
                    box-shadow: 10px 10px 0px #1D1D1D;
                    position: relative;
                    overflow: hidden;
                }

                .modal-header {
                    padding: 20px;
                    border-bottom: 3px solid #1D1D1D;
                    background: #FFF;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .title {
                    font-size: 1.4rem;
                    font-weight: 900;
                    margin: 0;
                    line-height: 1;
                    letter-spacing: -1px;
                }

                .subtitle {
                    font-size: 0.6rem;
                    font-weight: 700;
                    color: #888;
                    letter-spacing: 1px;
                }

                .cycle-badge {
                    background: #1D1D1D;
                    color: #F5F0E6;
                    font-size: 0.7rem;
                    font-weight: 800;
                    padding: 4px 8px;
                    border-radius: 4px;
                }

                .calendar-grid {
                    flex: 1;
                    overflow-y: auto;
                    padding: 20px;
                    display: grid;
                    grid-template-columns: repeat(5, 1fr);
                    gap: 8px;
                    background: #EBE6DA;
                }

                .grid-cell {
                    aspect-ratio: 1;
                    background: #FFF;
                    border: 2px solid #CCC;
                    border-radius: 4px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    position: relative;
                    transition: all 0.2s;
                }

                .cell-day {
                    position: absolute;
                    top: 2px;
                    left: 4px;
                    font-size: 0.55rem;
                    font-weight: 700;
                    color: #AAA;
                }

                .cell-reward {
                    font-size: 0.8rem;
                    font-weight: 800;
                    color: #444;
                }

                /* Past State */
                .grid-cell.past {
                    background: #DDD;
                    border-color: #BBB;
                    opacity: 0.8;
                }
                .grid-cell.past .cell-icon {
                    color: #666;
                    font-weight: 900;
                }

                /* Today State */
                .grid-cell.today {
                    background: #F4A261;
                    border: 2px solid #1D1D1D;
                    transform: scale(1.1);
                    z-index: 2;
                    box-shadow: 4px 4px 0px rgba(0,0,0,0.1);
                }
                .grid-cell.today .cell-day {
                    color: #1D1D1D;
                    opacity: 0.6;
                }
                .grid-cell.today .cell-reward {
                    color: #1D1D1D;
                    font-size: 1rem;
                    font-weight: 900;
                }

                /* Milestone State */
                .grid-cell.milestone:not(.past):not(.today) {
                    border-color: #E76F51;
                    background: #FFF5F2;
                }
                .grid-cell.milestone .cell-reward {
                    color: #E76F51;
                }

                /* Footer */
                .footer-action {
                    padding: 20px;
                    border-top: 3px solid #1D1D1D;
                    background: #FFF;
                }

                .today-summary {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 12px;
                    font-size: 0.8rem;
                    font-weight: 700;
                    color: #666;
                }

                .highlight-text {
                    color: #1D1D1D;
                    font-weight: 900;
                }

                /* Buttons */
                .btn-primary {
                    width: 100%;
                    background: #1D1D1D;
                    color: #F5F0E6;
                    border: 2px solid #1D1D1D;
                    padding: 16px;
                    font-size: 1rem;
                    font-weight: 800;
                    cursor: pointer;
                    text-transform: uppercase;
                    box-shadow: 4px 4px 0px rgba(0,0,0,0.2);
                    transition: transform 0.1s;
                }
                .btn-primary:active {
                    transform: translate(2px, 2px);
                    box-shadow: 2px 2px 0px rgba(0,0,0,0.2);
                }

                /* Overlay Screen (Multiplier) */
                .overlay-screen {
                    padding: 40px 20px;
                    text-align: center;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    height: 100%;
                }

                .system-msg {
                    margin-bottom: 30px;
                }
                .system-msg h3 {
                    margin: 10px 0 0;
                    font-size: 1.5rem;
                    font-weight: 900;
                    text-transform: uppercase;
                    line-height: 1;
                }
                .blink {
                    color: #E76F51;
                    font-weight: 800;
                    font-size: 0.7rem;
                    letter-spacing: 1px;
                    animation: blink 1s infinite;
                }

                .boost-card {
                    background: #2A9D8F;
                    color: #FFF;
                    padding: 24px;
                    border: 3px solid #1D1D1D;
                    box-shadow: 6px 6px 0px rgba(0,0,0,0.1);
                    margin-bottom: 30px;
                    width: 100%;
                }
                .boost-val {
                    font-size: 4rem;
                    font-weight: 900;
                    line-height: 1;
                }
                .boost-calc {
                    font-family: monospace;
                    margin-top: 8px;
                    opacity: 0.9;
                }

                .action-stack {
                    width: 100%;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }
                .btn-boost {
                    background: #E76F51;
                    color: #FFF;
                }
                .btn-secondary {
                    background: transparent;
                    border: none;
                    text-decoration: underline;
                    font-weight: 700;
                    cursor: pointer;
                    color: #666;
                }

                .success-state {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    height: 100%;
                    padding: 40px;
                    text-align: center;
                }

                @keyframes blink {
                    50% { opacity: 0; }
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `}</style>
        </div>
    );
};
