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
    <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2">
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
        <polyline points="16 6 12 2 8 6" />
        <line x1="12" y1="2" x2="12" y2="15" />
    </svg>
);

export const NetworkSection: FC<NetworkSectionProps> = ({ gameState, telegramUserId, onShare }) => {
    const [stats, setStats] = useState<ReferralStats | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const referralCode = telegramUserId ? `OP_${telegramUserId}` : 'OP_GUEST';

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const initData = (window as any).Telegram?.WebApp?.initData || '';
                const response = await fetch('/api/referral/stats', {
                    headers: { 'X-Telegram-Init-Data': initData }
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
                console.error('Failed to fetch stats:', error);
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
            {/* Header */}
            <header className="section-header">
                <h1 className="title">NETWORK</h1>
                <p className="subtitle">REFERRAL PROTOCOL // V.2.0</p>
            </header>

            {/* Operator Key Panel */}
            <div className="operator-key-panel">
                <div className="panel-header">
                    <span>OPERATOR KEY</span>
                    <button className="share-icon" onClick={onShare}>
                        <IconShare />
                    </button>
                </div>

                <div className="code-display" onClick={handleCopyCode}>
                    <span className="code-value">{displayCode}</span>
                    <span className="code-hint">TAP TO COPY</span>
                </div>

                <button className="btn-invite" onClick={onShare}>
                    INVITE OPERATORS
                </button>
            </div>

            {/* Stats Row */}
            <div className="stats-row">
                <div className="stat-box">
                    <span className="stat-label">UNITS RECRUITED</span>
                    <span className="stat-value">{unitsRecruited}</span>
                </div>
                <div className="stat-box highlight">
                    <span className="stat-label">BONUS EARNED</span>
                    <span className="stat-value">{bonusEarnings} PTS</span>
                </div>
            </div>

            {/* Commission Model */}
            <div className="panel">
                <div className="panel-header-simple">COMMISSION MODEL</div>
                <div className="commission-row">
                    <div className="commission-badge">
                        <span className="bonus-amount">+50</span>
                        <span className="bonus-unit">PTS/UNIT</span>
                    </div>
                    <div className="commission-text">
                        <p>Earn <strong>+50 PTS</strong> for each operator you recruit.</p>
                        <p className="sub">Bonus credited instantly when they join.</p>
                    </div>
                </div>
                <div className="commission-footer">
                    <span>Direct Referrals</span>
                    <span className="green">+50 PTS</span>
                </div>
            </div>

            {/* How It Works */}
            <div className="panel">
                <div className="panel-header-simple">HOW IT WORKS</div>
                <div className="steps-list">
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

                /* Operator Key Panel */
                .operator-key-panel {
                    background: #C65048;
                    border-left: 4px solid #7A3A35;
                    padding: 16px;
                }
                .operator-key-panel .panel-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-family: var(--font-mono);
                    font-size: 0.65rem;
                    font-weight: bold;
                    color: white;
                    opacity: 0.9;
                    margin-bottom: 12px;
                }
                .share-icon {
                    background: none;
                    border: none;
                    color: white;
                    cursor: pointer;
                }
                .code-display {
                    background: #1D1D1D;
                    padding: 16px;
                    text-align: center;
                    cursor: pointer;
                    margin-bottom: 12px;
                }
                .code-value {
                    display: block;
                    font-family: var(--font-mono);
                    font-size: 1.3rem;
                    font-weight: bold;
                    color: white;
                    letter-spacing: 2px;
                }
                .code-hint {
                    display: block;
                    font-family: var(--font-mono);
                    font-size: 0.55rem;
                    color: #888;
                    margin-top: 4px;
                }
                .btn-invite {
                    width: 100%;
                    padding: 14px;
                    background: #F5A524;
                    border: none;
                    font-family: var(--font-poster);
                    font-size: 1rem;
                    color: var(--color-ink);
                    cursor: pointer;
                }

                /* Stats Row */
                .stats-row {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 12px;
                }
                .stat-box {
                    background: white;
                    border: 1px solid #E0E0E0;
                    padding: 16px;
                    text-align: center;
                }
                .stat-box.highlight {
                    background: #1D1D1D;
                    border-color: #1D1D1D;
                    color: white;
                }
                .stat-label {
                    display: block;
                    font-family: var(--font-mono);
                    font-size: 0.55rem;
                    color: #888;
                    letter-spacing: 0.5px;
                    margin-bottom: 8px;
                }
                .stat-box.highlight .stat-label {
                    color: #AAA;
                }
                .stat-value {
                    font-family: var(--font-poster);
                    font-size: 1.3rem;
                }

                /* Panels */
                .panel {
                    background: white;
                    border: 1px solid #E0E0E0;
                    padding: 16px;
                }
                .panel-header-simple {
                    font-family: var(--font-mono);
                    font-size: 0.65rem;
                    font-weight: bold;
                    color: #555;
                    letter-spacing: 0.5px;
                    margin-bottom: 12px;
                }

                /* Commission */
                .commission-row {
                    display: flex;
                    gap: 16px;
                    align-items: center;
                    margin-bottom: 12px;
                }
                .commission-badge {
                    background: #3E7A8C;
                    color: white;
                    padding: 10px 12px;
                    text-align: center;
                    flex-shrink: 0;
                }
                .bonus-amount {
                    display: block;
                    font-family: var(--font-poster);
                    font-size: 1.4rem;
                    line-height: 1;
                }
                .bonus-unit {
                    font-family: var(--font-mono);
                    font-size: 0.55rem;
                }
                .commission-text p {
                    margin: 0;
                    font-size: 0.8rem;
                    line-height: 1.4;
                }
                .commission-text .sub {
                    color: #888;
                    font-size: 0.75rem;
                }
                .commission-footer {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding-top: 12px;
                    border-top: 1px solid #EEE;
                    font-family: var(--font-body);
                    font-size: 0.85rem;
                }
                .green {
                    color: #06D6A0;
                    font-weight: bold;
                }

                /* Steps */
                .steps-list {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }
                .step {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }
                .step-num {
                    width: 24px;
                    height: 24px;
                    background: var(--color-ink);
                    color: white;
                    font-family: var(--font-mono);
                    font-size: 0.75rem;
                    font-weight: bold;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                .step-text {
                    font-size: 0.85rem;
                    color: #333;
                }
            `}</style>
        </div>
    );
};
