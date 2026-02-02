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
    // Phases: 'initial' -> 'multiplier' -> 'complete'
    const [phase, setPhase] = useState<"initial" | "multiplier" | "complete">("initial");
    const [isLoading, setIsLoading] = useState(false);
    const [selectedMultiplier, setSelectedMultiplier] = useState(1);
    const [baseReward, setBaseReward] = useState(0);

    if (!isOpen) return null;

    const dayIndex = Math.min(currentStreakDay, 29);
    const reward = STREAK_REWARDS_30[dayIndex];
    const randomMultiplier = AD_MULTIPLIERS[Math.floor(Math.random() * AD_MULTIPLIERS.length)];

    const handleClaimClick = async () => {
        setIsLoading(true);
        setBaseReward(reward);

        // Play Ad directly
        const adWatched = await playAd();

        setIsLoading(false);
        if (adWatched) {
            setSelectedMultiplier(randomMultiplier);
            setPhase("multiplier");
        } else {
            // If ad fails, user stays on screen to try again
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
                {phase === "initial" && (
                    <>
                        <div className="modal-top-bar">
                            <span className="badge-day">DAY {dayIndex + 1}</span>
                        </div>

                        <h2 className="modal-title">DAILY SUPPLY</h2>

                        <div className="reward-box">
                            <span className="plus-icon">+</span>
                            <span className="amount">{reward}</span>
                            <span className="unit">PTS</span>
                        </div>

                        <button
                            className={`btn-primary ${isLoading ? 'loading' : ''}`}
                            onClick={handleClaimClick}
                            disabled={isLoading}
                        >
                            {isLoading ? 'CONNECTING...' : 'CLAIM SUPPLY'}
                        </button>
                    </>
                )}

                {phase === "multiplier" && (
                    <>
                        <div className="modal-top-bar">
                            <span className="badge-success">SIGNAL SECURED</span>
                        </div>

                        <h2 className="modal-title">BOOST SIGNAL?</h2>

                        <div className="multiplier-box">
                            <div className="multiplier-value">{selectedMultiplier}x</div>
                            <div className="multiplier-preview">
                                {Math.floor(baseReward * selectedMultiplier)} PTS
                            </div>
                        </div>

                        <div className="action-stack">
                            <button
                                className={`btn-primary btn-boost ${isLoading ? 'loading' : ''}`}
                                onClick={handleMultiplierClick}
                                disabled={isLoading}
                            >
                                {isLoading ? 'BOOSTING...' : `AMPLIFY (${selectedMultiplier}x)`}
                            </button>

                            <button
                                className="btn-secondary"
                                onClick={handleTakeReward}
                                disabled={isLoading}
                            >
                                ACCEPT {baseReward} PTS
                            </button>
                        </div>
                    </>
                )}

                {phase === "complete" && (
                    <div className="success-state">
                        <div className="success-icon">✓</div>
                        <h2>RECEIVED</h2>
                    </div>
                )}
            </div>

            <style jsx>{`
                .modal-overlay {
                    position: fixed;
                    top: 0; left: 0; right: 0; bottom: 0;
                    background: rgba(0, 0, 0, 0.85);
                    backdrop-filter: blur(4px);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                    animation: fadeIn 0.2s ease-out;
                }

                .modal-content {
                    background: #F5F0E6;
                    border: 3px solid #1D1D1D;
                    border-radius: 4px;
                    padding: 32px 24px;
                    width: 85%;
                    max-width: 340px;
                    text-align: center;
                    box-shadow: 8px 8px 0px #1D1D1D;
                    position: relative;
                }

                .modal-top-bar {
                    margin-bottom: 16px;
                }

                .badge-day, .badge-success {
                    background: #1D1D1D;
                    color: #F5F0E6;
                    padding: 6px 14px;
                    border-radius: 4px;
                    font-size: 0.75rem;
                    font-weight: 800;
                    letter-spacing: 1px;
                    text-transform: uppercase;
                }
                
                .badge-success {
                    background: #4CAF50;
                    color: #FFF;
                    border: 2px solid #1D1D1D;
                }

                .modal-title {
                    font-size: 1.8rem;
                    font-weight: 900;
                    color: #1D1D1D;
                    margin: 0 0 24px 0;
                    text-transform: uppercase;
                    line-height: 0.9;
                    letter-spacing: -1px;
                }

                .reward-box {
                    background: #F4A261;
                    border: 3px solid #1D1D1D;
                    border-radius: 4px;
                    padding: 30px 20px;
                    margin-bottom: 24px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 4px 4px 0px rgba(0,0,0,0.1);
                    position: relative;
                    overflow: hidden;
                }
                
                .reward-box::before {
                    content: '';
                    position: absolute;
                    width: 120px;
                    height: 120px;
                    background: rgba(255,255,255,0.2);
                    border-radius: 50%;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                }

                .plus-icon {
                    font-size: 2rem;
                    line-height: 1;
                    font-weight: 900;
                    color: #1D1D1D;
                    margin-bottom: -10px;
                }

                .amount {
                    font-size: 4.5rem;
                    font-weight: 900;
                    color: #1D1D1D;
                    line-height: 1;
                }

                .unit {
                    font-size: 1.2rem;
                    font-weight: 800;
                    color: #1D1D1D;
                    letter-spacing: 2px;
                    margin-top: 5px;
                }

                .multiplier-box {
                    background: #2A9D8F;
                    border: 3px solid #1D1D1D;
                    border-radius: 4px;
                    padding: 24px;
                    margin-bottom: 24px;
                    color: #FFF;
                    box-shadow: 4px 4px 0px rgba(0,0,0,0.1);
                }

                .multiplier-value {
                    font-size: 3rem;
                    font-weight: 900;
                }

                .multiplier-preview {
                    font-size: 1.1rem;
                    font-weight: 700;
                    opacity: 0.9;
                }

                .btn-primary {
                    width: 100%;
                    background: #1D1D1D;
                    color: #F5F0E6;
                    border: 2px solid #1D1D1D;
                    padding: 18px;
                    font-size: 1rem;
                    font-weight: 800;
                    letter-spacing: 0.5px;
                    cursor: pointer;
                    transition: all 0.1s;
                    text-transform: uppercase;
                    box-shadow: 4px 4px 0px rgba(0,0,0,0.2);
                    position: relative;
                }

                .btn-primary:active:not(:disabled) {
                    transform: translate(2px, 2px);
                    box-shadow: 2px 2px 0px rgba(0,0,0,0.2);
                }

                .btn-boost {
                    background: #E76F51;
                    color: #FFF;
                }

                .btn-secondary {
                    width: 100%;
                    background: transparent;
                    color: #666;
                    border: none;
                    padding: 14px;
                    font-size: 0.9rem;
                    font-weight: 700;
                    cursor: pointer;
                    text-decoration: underline;
                    text-transform: uppercase;
                }

                .action-stack {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }

                .btn-primary.loading {
                    opacity: 0.8;
                    cursor: wait;
                }
                
                .success-state {
                    padding: 40px 0;
                }
                
                .success-icon {
                    font-size: 80px;
                    color: #1D1D1D;
                    line-height: 1;
                    margin-bottom: 16px;
                }

                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(5px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};
