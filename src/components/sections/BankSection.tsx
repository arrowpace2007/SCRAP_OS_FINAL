"use client";

import { FC, useState, useEffect } from "react";
import { GameState } from "@/lib/gameConfig";
import { useTonConnectUI, useTonWallet } from "@tonconnect/ui-react";
import { Address } from "@ton/core";

interface BankSectionProps {
    gameState: GameState;
    tonPrice: number;
    onWithdraw: (address: string, amount: number) => void;
    onGenerateGasFee: () => Promise<boolean>; // Returns true if gas generated successfully
}

// Icons
const IconShare = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2">
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
        <polyline points="16 6 12 2 8 6" />
        <line x1="12" y1="2" x2="12" y2="15" />
    </svg>
);

const IconWallet = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm4 4h6v2H9V9zm0 4h6v2H9v-2z" />
    </svg>
);

// Helper to shorten wallet address
const shortenAddress = (address: string) => {
    if (!address) return "";
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

// Add History Item Interface
interface HistoryItem {
    id: string;
    amount: number;
    status: "pending" | "paid" | "rejected";
    createdAt: number;
}

export const BankSection: FC<BankSectionProps> = ({ gameState, tonPrice, onWithdraw, onGenerateGasFee }) => {
    const [tonConnectUI] = useTonConnectUI();
    const wallet = useTonWallet();
    const [isWithdrawing, setIsWithdrawing] = useState(false);

    const isConnected = !!wallet;
    // Formatting address
    const rawAddress = wallet?.account?.address || "";
    const walletAddress = rawAddress
        ? Address.parse(rawAddress).toString({ urlSafe: true, bounceable: false })
        : "";

    // History State
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [loadingHistory, setLoadingHistory] = useState(false);

    // Fetch History
    useEffect(() => {
        const fetchHistory = async () => {
            const initData = (window as any).Telegram?.WebApp?.initData;
            if (!initData) return;

            setLoadingHistory(true);
            try {
                const res = await fetch("/api/withdrawals/history", {
                    headers: { "X-Telegram-Init-Data": initData }
                });
                if (res.ok) {
                    const data = await res.json();
                    setHistory(data.history || []);
                }
            } catch (e) {
                console.error("Failed to load history", e);
            } finally {
                setLoadingHistory(false);
            }
        };
        fetchHistory();
    }, [gameState.totalCoins]); // Refresh when coins change (implying potentiual withdrawal)

    const handleConnect = async () => {
        if (isConnected) {
            await tonConnectUI.disconnect();
        } else {
            await tonConnectUI.openModal();
        }
    };

    const handleInvite = () => {
        const inviteLink = "https://t.me/share/url?url=https://t.me/YourBotName&text=Join%20me%20mining%20TON!";
        if (typeof window !== 'undefined' && (window as any).Telegram?.WebApp) {
            (window as any).Telegram.WebApp.openTelegramLink(inviteLink);
        } else {
            window.open(inviteLink, '_blank');
        }
    };

    const handleWithdraw = async () => {
        if (!canWithdraw) return;
        if (!isConnected) {
            alert("Please connect your TON wallet first.");
            return;
        }

        setIsWithdrawing(true);
        await onWithdraw(walletAddress, gameState.totalCoins);
        setIsWithdrawing(false);
    };

    const MINIMUM_WITHDRAWAL = 10000;
    const COIN_TO_TON_RATE = 0.00001; // 10000 PTS = 0.1 TON

    const tonAmount = gameState.totalCoins * COIN_TO_TON_RATE;
    const usdAmount = tonAmount * tonPrice;
    const canWithdraw = gameState.totalCoins >= MINIMUM_WITHDRAWAL;
    const progress = Math.min(100, (gameState.totalCoins / MINIMUM_WITHDRAWAL) * 100);

    return (
        <div className="bank-section">
            <h1 className="header-large">BANK</h1>
            <p className="subtitle">LIQUIDITY TERMINAL // V.0.9</p>

            {/* 1. Main Monitor */}
            <div className="terminal-monitor">
                <div className="monitor-glass">
                    <div className="monitor-label">TOTAL ASSETS (PTS)</div>
                    <div className="monitor-value scan-line-text">{gameState.totalCoins.toFixed(2)}</div>
                    <div className="monitor-grid"></div>
                </div>

                <div className="monitor-stats">
                    <div className="stat-box br-right">
                        <span className="stat-label">WORTH (TON)</span>
                        <span className="stat-value text-blue">{tonAmount.toFixed(4)}</span>
                    </div>
                    <div className="stat-box">
                        <span className="stat-label">VALUE (USD)</span>
                        <span className="stat-value text-green">${usdAmount.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            {/* 2. Connectivity Panel */}
            <div className="connectivity-panel">
                <div className="cp-header">
                    <span className="cp-title">CONNECT WALLET</span>
                    <div className={`status-indicator ${isConnected ? 'success' : 'warning'}`}></div>
                </div>
                <div className="cp-body">
                    <p className={`chk-label ${isConnected ? 'text-green' : ''}`}>
                        {isConnected ? `LINKED: ${shortenAddress(walletAddress)}` : 'STATUS: DISCONNECTED'}
                    </p>
                    <button className="btn-wallet-connect" onClick={handleConnect}>
                        <span className={`btn-icon ${isConnected ? 'bg-green' : ''}`}>
                            <IconWallet />
                        </span>
                        <span className="btn-text">
                            {isConnected ? 'DISCONNECT WALLET' : 'CONNECT TON WALLET'}
                        </span>
                        <div className={`btn-deco ${isConnected ? 'bg-green' : ''}`}></div>
                    </button>
                </div>
            </div>

            {/* 3. Invite 'Punch Card' */}
            <div className="punch-card" onClick={handleInvite} style={{ cursor: 'pointer' }}>
                <div className="pc-holes">
                    <span></span><span></span><span></span><span></span>
                </div>
                <div className="pc-content">
                    <div className="pc-left">
                        <h3 className="pc-title">REFERRAL KEY</h3>
                        <span className="pc-reward">REWARD: 50 PTS</span>
                    </div>
                    <button className="btn-icon-square">
                        <IconShare />
                    </button>
                </div>
            </div>

            {/* 4. GAS FEE SIMULATOR - Required for withdrawal */}
            <div className="gas-fee-panel">
                <div className="gf-header">
                    <span>TRANSMISSION ENERGY (GAS FEE)</span>
                    <span className="gf-counter">{gameState.gasFeeEnergy || 0}/3</span>
                </div>

                <div className="gf-progress">
                    {[0, 1, 2].map(i => (
                        <div
                            key={i}
                            className={`gf-segment ${(gameState.gasFeeEnergy || 0) > i ? 'filled' : ''}`}
                        />
                    ))}
                </div>

                <p className="gf-desc">
                    Generate energy to process blockchain transaction
                </p>

                <button
                    className={`btn btn-full ${(gameState.gasFeeEnergy || 0) < 3 ? 'btn-action' : 'btn-disabled'}`}
                    onClick={onGenerateGasFee}
                    disabled={(gameState.gasFeeEnergy || 0) >= 3}
                    style={(gameState.gasFeeEnergy || 0) < 3 ? { background: '#457B9D', color: '#F5F0E6' } : {}}
                >
                    {(gameState.gasFeeEnergy || 0) >= 3
                        ? 'ENERGY READY ✓'
                        : `GENERATE ENERGY (WATCH AD ${(gameState.gasFeeEnergy || 0) + 1}/3)`
                    }
                </button>
            </div>

            {/* 5. Withdrawal Switch */}
            <div className={`switch-panel ${canWithdraw && (gameState.gasFeeEnergy || 0) >= 3 ? 'ready' : 'locked'}`}>
                <div className="switch-header">
                    <span>OUTBOUND TRANSFER</span>
                    <span className="font-mono">{progress.toFixed(2)}% CHARGED</span>
                </div>

                <div className="progress-track">
                    <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                </div>

                {(gameState.gasFeeEnergy || 0) < 3 && (
                    <p className="gas-warning">⚡ Generate Gas Fee Energy First</p>
                )}

                <button
                    className="btn-withdraw"
                    disabled={!canWithdraw || isWithdrawing || (gameState.gasFeeEnergy || 0) < 3}
                    onClick={handleWithdraw}
                >
                    {isWithdrawing
                        ? "PROCESSING..."
                        : ((gameState.gasFeeEnergy || 0) < 3
                            ? "NEED GAS ENERGY"
                            : (canWithdraw ? "EXECUTE WITHDRAWAL" : `REQ: ${MINIMUM_WITHDRAWAL.toLocaleString()} PTS`)
                        )
                    }
                </button>
            </div>

            {/* 5. History Log */}
            <div className="history-panel">
                <div className="hp-header">TRANSACTION LOG</div>
                <div className="hp-list">
                    {loadingHistory && <div className="hp-empty">Loading data...</div>}
                    {!loadingHistory && history.length === 0 && <div className="hp-empty">NO RECORDS FOUND</div>}
                    {history.map(item => (
                        <div key={item.id} className="hp-item">
                            <div className="hp-left">
                                <span className="hp-amount">{item.amount.toLocaleString()} PTS</span>
                                <span className="hp-date">{new Date(item.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className={`hp-status ${item.status}`}>
                                {item.status.toUpperCase()}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                /* ... Existing Styles ... */
                .bank-section { display: flex; flex-direction: column; gap: 24px; }
                .header-large { font-size: 4rem; font-weight: 900; line-height: 0.8; letter-spacing: -2px; color: #1D1D1D; margin-bottom: 4px; }
                .subtitle { font-family: var(--font-tech); font-size: 0.75rem; letter-spacing: 2px; color: #8B8B8B; border-bottom: 2px solid #1D1D1D; padding-bottom: 16px; }
                
                .terminal-monitor { border: 4px solid #1D1D1D; background: #1D1D1D; color: #F5F0E6; display: flex; flex-direction: column; }
                .monitor-glass { padding: 24px; position: relative; background: #1D1D1D; border-bottom: 1px solid #333; overflow: hidden; }
                .monitor-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px); background-size: 10px 10px; pointer-events: none; }
                .monitor-label { font-family: var(--font-tech); font-size: 0.7rem; color: #8B8B8B; letter-spacing: 1px; margin-bottom: 8px; }
                .monitor-value { font-family: var(--font-header); font-size: 3.5rem; line-height: 1; font-weight: 700; color: #F5F0E6; }
                
                .monitor-stats { display: flex; background: #2D2D2D; }
                .stat-box { flex: 1; padding: 12px; display: flex; flex-direction: column; align-items: center; }
                .br-right { border-right: 1px solid #1D1D1D; }
                .stat-label { font-size: 0.6rem; color: #8B8B8B; margin-bottom: 4px; }
                .stat-value { font-family: var(--font-mono); font-size: 1rem; color: #F4A261; }
                .text-blue { color: #A8DADC; }
                .text-green { color: #E9C46A; }

                .connectivity-panel { border: 2px solid #1D1D1D; background: #F5F0E6; padding: 4px; }
                .cp-header { display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: #E5E5E5; border-bottom: 2px solid #1D1D1D; }
                .cp-title { font-size: 0.7rem; font-weight: 800; opacity: 0.6; }
                .status-indicator { width: 8px; height: 8px; background: #CCC; border-radius: 50%; border: 1px solid #1D1D1D; }
                .status-indicator.success { background: #E9C46A; animation: none; border-color: #E9C46A; box-shadow: 0 0 10px #E9C46A; }
                .status-indicator.warning { background: #E63946; animation: blink 1s infinite; }
                .cp-body { padding: 20px 12px; display: flex; flex-direction: column; align-items: center; gap: 12px; }
                .chk-label { font-family: var(--font-mono); font-size: 0.7rem; color: #E63946; }
                .text-green { color: #E9C46A; }
                .bg-green { background-color: #E9C46A; }
                
                .btn-wallet-connect { width: 100%; background: #1D1D1D; color: #F5F0E6; border: none; display: flex; align-items: stretch; height: 48px; cursor: pointer; position: relative; transform: skew(-5deg); }
                .btn-icon { width: 48px; background: #F4A261; color: #1D1D1D; display: flex; align-items: center; justify-content: center; }
                .btn-text { flex: 1; display: flex; align-items: center; justify-content: center; font-family: var(--font-header); font-weight: 900; font-size: 0.9rem; letter-spacing: 1px; }
                .btn-deco { width: 10px; background: #E63946; }

                .punch-card { background: #F4A261; display: flex; border-left: 6px dotted #1D1D1D; border-right: 2px solid #1D1D1D; border-top: 2px solid #1D1D1D; border-bottom: 2px solid #1D1D1D; padding: 16px; align-items: center; position: relative; box-shadow: 4px 4px 0px rgba(0,0,0,0.1); }
                .pc-holes { position: absolute; left: -6px; top: 0; bottom: 0; display: flex; flex-direction: column; justify-content: space-around; }
                .pc-holes span { width: 12px; height: 12px; background: #F5F0E6; border-radius: 50%; border: 2px solid #1D1D1D; margin-left: -6px; }
                .pc-content { display: flex; flex: 1; justify-content: space-between; align-items: center; }
                .pc-title { font-family: var(--font-header); font-size: 1.2rem; font-weight: 900; line-height: 1; margin-bottom: 4px; }
                .pc-reward { font-family: var(--font-mono); font-size: 0.8rem; background: #1D1D1D; color: #F5F0E6; padding: 2px 6px; }
                .btn-icon-square { width: 40px; height: 40px; background: #F5F0E6; border: 2px solid #1D1D1D; display: flex; align-items: center; justify-content: center; color: #1D1D1D; cursor: pointer; }

                /* GAS FEE PANEL */
                .gas-fee-panel { border: 3px solid #457B9D; background: #F5F0E6; padding: 16px; }
                .gf-header { display: flex; justify-content: space-between; align-items: center; font-family: var(--font-tech); font-size: 0.65rem; font-weight: 700; margin-bottom: 12px; letter-spacing: 1px; }
                .gf-counter { background: #457B9D; color: #F5F0E6; padding: 4px 8px; font-weight: 900; }
                .gf-progress { display: flex; gap: 8px; margin-bottom: 12px; }
                .gf-segment { flex: 1; height: 24px; background: #E5E5E5; border: 2px solid #1D1D1D; }
                .gf-segment.filled { background: #457B9D; }
                .gf-desc { font-size: 0.7rem; color: #666; margin-bottom: 12px; text-align: center; }
                .gas-warning { font-size: 0.7rem; color: #E63946; text-align: center; margin-bottom: 12px; font-weight: 700; }

                .switch-panel { border: 2px solid #1D1D1D; padding: 16px; background: #F5F0E6; }
                .switch-header { display: flex; justify-content: space-between; font-size: 0.7rem; font-weight: 700; margin-bottom: 12px; text-transform: uppercase; }
                .progress-track { height: 12px; background: #E5E5E5; border: 1px solid #1D1D1D; margin-bottom: 16px; position: relative; }
                .progress-bar { height: 100%; background: repeating-linear-gradient(45deg, #E63946, #E63946 5px, #1D1D1D 5px, #1D1D1D 10px); }
                .btn-withdraw { width: 100%; padding: 14px; background: #1D1D1D; color: #8B8B8B; border: 2px solid #1D1D1D; font-family: var(--font-mono); font-size: 0.8rem; cursor: not-allowed; opacity: 0.5; }
                .switch-panel.ready .btn-withdraw { background: #E63946; color: #F5F0E6; cursor: pointer; opacity: 1; font-weight: 900; border-color: #E63946; }

                /* HISTORY PANEL */
                .history-panel { border: 2px solid #1D1D1D; background: #fff; }
                .hp-header { background: #1D1D1D; color: #fff; padding: 8px 12px; font-size: 0.7rem; font-weight: 800; letter-spacing: 1px; }
                .hp-list { padding: 0; max-height: 200px; overflow-y: auto; }
                .hp-empty { padding: 20px; text-align: center; color: #ccc; font-size: 0.75rem; font-style: italic; }
                .hp-item { display: flex; justify-content: space-between; align-items: center; padding: 12px; border-bottom: 1px solid #eee; }
                .hp-left { display: flex; flex-direction: column; }
                .hp-amount { font-weight: 700; font-size: 0.9rem; color: #1D1D1D; }
                .hp-date { font-size: 0.65rem; color: #888; }
                .hp-status { font-size: 0.7rem; font-weight: 800; padding: 2px 6px; border-radius: 4px; }
                .hp-status.pending { background: #FFF3CD; color: #856404; }
                .hp-status.paid { background: #D4EDDA; color: #155724; }
                .hp-status.rejected { background: #F8D7DA; color: #721C24; }
                
                @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
            `}</style>
        </div>
    );
};
