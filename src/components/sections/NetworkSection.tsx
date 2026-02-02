"use client";

import { FC, useEffect, useState } from "react";
import { GameState } from "@/lib/gameConfig";

interface NetworkSectionProps {
    gameState: GameState;
    telegramUserId: string | null;
    onShare: () => void;
}

interface ReferralStats {
    referralCode: string;
    unitsRecruited: number;
    bonusEarnings: number;
}

const IconShare = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2">
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
        <polyline points="16 6 12 2 8 6" />
        <line x1="12" y1="2" x2="12" y2="15" />
    </svg>
);

export const NetworkSection: FC<NetworkSectionProps> = ({ gameState, telegramUserId, onShare }) => {
    const [stats, setStats] = useState<ReferralStats | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Generate referral code from Telegram user ID or fallback
    const referralCode = telegramUserId ? `OP_${telegramUserId}` : 'OP_GUEST';

    // Fetch referral stats on mount
    useEffect(() => {
        const fetchStats = async () => {
            try {
                const initData = (window as any).Telegram?.WebApp?.initData || '';

                const response = await fetch('/api/referral/stats', {
                    headers: {
                        'X-Telegram-Init-Data': initData
                    }
                });

                if (response.ok) {
                    const data = await response.json();
                    setStats({
                        referralCode: data.referralCode || referralCode,
                        unitsRecruited: data.unitsRecruited || 0,
                        bonusEarnings: data.bonusEarnings || 0
                    });
                }
            } catch (error) {
                console.error('Failed to fetch referral stats:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchStats();
    }, [referralCode]);

    const displayCode = stats?.referralCode || referralCode;
    const unitsRecruited = stats?.unitsRecruited || 0;
    const bonusEarnings = stats?.bonusEarnings || 0;

    const handleCopyCode = () => {
        navigator.clipboard.writeText(displayCode);
    };

    return (
        <div className="network-section">
            <h1 className="header-large">NETWORK</h1>
            <p className="subtitle">REFERRAL PROTOCOL // V.2.0</p>

            {/* Referral Key Card */}
            <div className="panel referral-panel">
                <div className="panel-header">
                    <span>OPERATOR KEY</span>
                    <button className="btn-icon-square" onClick={onShare}>
                        <IconShare />
                    </button>
                </div>

                <div className="referral-code-box" onClick={handleCopyCode}>
                    <span className="code">{displayCode}</span>
                    <span className="tap-hint">TAP TO COPY</span>
                </div>

                <button className="btn btn-full btn-primary" onClick={onShare}>
                    INVITE OPERATORS
                </button>
            </div>

            {/* Stats Panel */}
            <div className="panel stats-panel">
                <div className="stat-row">
                    <div className="stat-box">
                        <span className="stat-label">UNITS RECRUITED</span>
                        <span className="stat-value large">
                            {isLoading ? '...' : unitsRecruited}
                        </span>
                    </div>
                    <div className="stat-box">
                        <span className="stat-label">BONUS EARNED</span>
                        <span className="stat-value large text-gold">
                            {isLoading ? '...' : `${bonusEarnings} PTS`}
                        </span>
                    </div>
                </div>
            </div>

            {/* Commission Explanation */}
            <div className="panel info-panel">
                <div className="panel-header">
                    <span>COMMISSION MODEL</span>
                </div>

                <div className="commission-info">
                    <div className="commission-rate">
                        <span className="rate-value">+50</span>
                        <span className="rate-label">PTS/UNIT</span>
                    </div>
                    <div className="commission-desc">
                        <p>Earn <strong>+50 PTS</strong> for each operator you recruit.</p>
                        <p className="sub">Bonus credited instantly when they join.</p>
                    </div>
                </div>

                <div className="tier-info">
                    <div className="tier-item">
                        <span className="tier-icon">👤</span>
                        <span className="tier-text">Direct Referrals</span>
                        <span className="tier-rate">+50 PTS</span>
                    </div>
                </div>
            </div>

            {/* How it Works */}
            <div className="panel">
                <div className="panel-header">
                    <span>HOW IT WORKS</span>
                </div>
                <div className="steps">
                    <div className="step">
                        <span className="step-num">1</span>
                        <span className="step-text">Share your unique operator key</span>
                    </div>
                    <div className="step">
                        <span className="step-num">2</span>
                        <span className="step-text">Friend opens SCRAP.OS via your link</span>
                    </div>
                    <div className="step">
                        <span className="step-num">3</span>
                        <span className="step-text">You earn +50 PTS instantly</span>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .network-section {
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

                .btn-icon-square {
                    width: 36px;
                    height: 36px;
                    background: #1D1D1D;
                    color: #F5F0E6;
                    border: none;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                }

                .referral-panel {
                    background: #F4A261;
                    border-left: 6px dotted #1D1D1D;
                }

                .referral-code-box {
                    background: #1D1D1D;
                    color: #F5F0E6;
                    padding: 16px;
                    margin-bottom: 16px;
                    text-align: center;
                    cursor: pointer;
                    position: relative;
                }

                .code {
                    font-family: var(--font-mono);
                    font-size: 1.2rem;
                    font-weight: 900;
                    letter-spacing: 1px;
                    display: block;
                    word-break: break-all;
                }

                .tap-hint {
                    font-size: 0.6rem;
                    color: #888;
                    margin-top: 4px;
                    display: block;
                }

                .stat-row {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 12px;
                }

                .stat-box {
                    background: #1D1D1D;
                    color: #F5F0E6;
                    padding: 16px;
                    text-align: center;
                }

                .stat-label {
                    font-family: var(--font-tech);
                    font-size: 0.6rem;
                    color: #888;
                    display: block;
                    margin-bottom: 8px;
                }

                .stat-value.large {
                    font-family: var(--font-header);
                    font-size: 1.8rem;
                    font-weight: 900;
                }

                .text-gold {
                    color: #F4A261;
                }

                .commission-info {
                    display: flex;
                    gap: 16px;
                    align-items: center;
                    margin-bottom: 16px;
                }

                .commission-rate {
                    background: #2A9D8F;
                    color: white;
                    padding: 16px;
                    text-align: center;
                    min-width: 80px;
                }

                .rate-value {
                    font-family: var(--font-header);
                    font-size: 2rem;
                    font-weight: 900;
                    display: block;
                }

                .rate-label {
                    font-size: 0.6rem;
                    display: block;
                }

                .commission-desc p {
                    margin: 0;
                    font-size: 0.85rem;
                    line-height: 1.4;
                }

                .commission-desc .sub {
                    color: #888;
                    font-size: 0.75rem;
                    margin-top: 4px;
                }

                .tier-info {
                    border-top: 1px solid #E5E5E5;
                    padding-top: 12px;
                }

                .tier-item {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 8px;
                    background: #E5E5E5;
                }

                .tier-icon {
                    font-size: 1.2rem;
                }

                .tier-text {
                    flex: 1;
                    font-size: 0.8rem;
                }

                .tier-rate {
                    font-family: var(--font-mono);
                    font-weight: 900;
                    color: #2A9D8F;
                }

                .steps {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }

                .step {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }

                .step-num {
                    width: 28px;
                    height: 28px;
                    background: #1D1D1D;
                    color: #F5F0E6;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 900;
                    font-size: 0.8rem;
                }

                .step-text {
                    font-size: 0.85rem;
                }
            `}</style>
        </div>
    );
};
