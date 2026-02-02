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
    const [phase, setPhase] = useState<"initial" | "watching" | "multiplier" | "complete">("initial");
    const [selectedMultiplier, setSelectedMultiplier] = useState(1);
    const [baseReward, setBaseReward] = useState(0);

    if (!isOpen) return null;

    const dayIndex = Math.min(currentStreakDay, 29);
    const reward = STREAK_REWARDS_30[dayIndex];
    const randomMultiplier = AD_MULTIPLIERS[Math.floor(Math.random() * AD_MULTIPLIERS.length)];

    const handleClaimClick = async () => {
        setPhase("watching");
        setBaseReward(reward);

        const adWatched = await playAd();

        if (adWatched) {
            setSelectedMultiplier(randomMultiplier);
            setPhase("multiplier");
        } else {
            setPhase("initial");
        }
    };

    const handleTakeReward = () => {
        onClaim(1);
        setPhase("complete");
        setTimeout(onClose, 500);
    };

    const handleWatchMultiplierAd = async () => {
        setPhase("watching");
        const adWatched = await playAd();

        if (adWatched) {
            onClaim(selectedMultiplier);
            setPhase("complete");
            setTimeout(onClose, 500);
        } else {
            setPhase("multiplier");
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                {phase === "initial" && (
                    <>
                        <div className="modal-header">
                            <span className="day-badge">DAY {dayIndex + 1}</span>
                            <h2>DAILY REWARD</h2>
                        </div>

                        <div className="reward-display">
                            <span className="reward-amount">+{reward}</span>
                            <span className="reward-label">PTS</span>
                        </div>

                        <p className="modal-desc">Watch an ad to claim your daily reward!</p>

                        <button className="btn-claim" onClick={handleClaimClick}>
                            CLAIM REWARD
                        </button>
                    </>
                )}

                {phase === "watching" && (
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Loading Ad...</p>
                    </div>
                )}

                {phase === "multiplier" && (
                    <>
                        <div className="modal-header">
                            <span className="success-badge">✓ AD COMPLETE</span>
                            <h2>DOUBLE UP?</h2>
                        </div>

                        <div className="multiplier-options">
                            <button className="btn-take" onClick={handleTakeReward}>
                                <span className="option-label">TAKE NOW</span>
                                <span className="option-value">+{baseReward} PTS</span>
                            </button>

                            <div className="or-divider">OR</div>

                            <button className="btn-multiplier" onClick={handleWatchMultiplierAd}>
                                <span className="option-label">WATCH AD FOR</span>
                                <span className="option-value multiplier-highlight">
                                    {selectedMultiplier}x (+{Math.floor(baseReward * selectedMultiplier)} PTS)
                                </span>
                            </button>
                        </div>
                    </>
                )}

                {phase === "complete" && (
                    <div className="success-state">
                        <span className="success-icon">🎉</span>
                        <h2>REWARD CLAIMED!</h2>
                    </div>
                )}
            </div>

            <style jsx>{`
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.85);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                    animation: fadeIn 0.3s ease;
                }

                .modal-content {
                    background: #F5F0E6;
                    border: 3px solid #1D1D1D;
                    border-radius: 12px;
                    padding: 24px;
                    width: 90%;
                    max-width: 340px;
                    text-align: center;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
                }

                .modal-header {
                    margin-bottom: 20px;
                }

                .day-badge {
                    display: inline-block;
                    background: #1D1D1D;
                    color: #F5F0E6;
                    padding: 4px 12px;
                    border-radius: 20px;
                    font-size: 0.7rem;
                    font-weight: 700;
                    letter-spacing: 1px;
                    margin-bottom: 8px;
                }

                .success-badge {
                    display: inline-block;
                    background: #4CAF50;
                    color: white;
                    padding: 4px 12px;
                    border-radius: 20px;
                    font-size: 0.7rem;
                    font-weight: 700;
                    margin-bottom: 8px;
                }

                h2 {
                    font-size: 1.5rem;
                    font-weight: 900;
                    color: #1D1D1D;
                    margin: 0;
                }

                .reward-display {
                    background: linear-gradient(135deg, #F4A261, #E76F51);
                    border-radius: 8px;
                    padding: 20px;
                    margin: 16px 0;
                }

                .reward-amount {
                    display: block;
                    font-size: 3rem;
                    font-weight: 900;
                    color: white;
                    line-height: 1;
                    text-shadow: 2px 2px 0 rgba(0,0,0,0.2);
                }

                .reward-label {
                    font-size: 1rem;
                    font-weight: 700;
                    color: rgba(255,255,255,0.9);
                    letter-spacing: 2px;
                }

                .modal-desc {
                    color: #666;
                    font-size: 0.85rem;
                    margin-bottom: 20px;
                }

                .btn-claim {
                    width: 100%;
                    background: #1D1D1D;
                    color: #F5F0E6;
                    border: none;
                    padding: 16px 24px;
                    font-size: 1rem;
                    font-weight: 800;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: transform 0.2s, box-shadow 0.2s;
                }

                .btn-claim:active {
                    transform: scale(0.98);
                }

                .loading-state {
                    padding: 40px 0;
                }

                .spinner {
                    width: 40px;
                    height: 40px;
                    border: 4px solid #EEE;
                    border-top-color: #1D1D1D;
                    border-radius: 50%;
                    margin: 0 auto 16px;
                    animation: spin 1s linear infinite;
                }

                .multiplier-options {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    margin-top: 20px;
                }

                .btn-take, .btn-multiplier {
                    width: 100%;
                    border: 2px solid #1D1D1D;
                    padding: 14px;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.2s;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                }

                .btn-take {
                    background: #F5F0E6;
                    color: #1D1D1D;
                }

                .btn-multiplier {
                    background: linear-gradient(135deg, #F4A261, #E76F51);
                    color: white;
                    border-color: transparent;
                }

                .option-label {
                    font-size: 0.7rem;
                    font-weight: 600;
                    opacity: 0.8;
                    letter-spacing: 0.5px;
                }

                .option-value {
                    font-size: 1.1rem;
                    font-weight: 800;
                    margin-top: 2px;
                }

                .multiplier-highlight {
                    color: white;
                    text-shadow: 1px 1px 0 rgba(0,0,0,0.2);
                }

                .or-divider {
                    color: #999;
                    font-size: 0.75rem;
                    font-weight: 600;
                }

                .success-state {
                    padding: 30px 0;
                }

                .success-icon {
                    font-size: 3rem;
                    display: block;
                    margin-bottom: 12px;
                }

                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};
