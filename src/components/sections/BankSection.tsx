"use client";

import { FC, useState, useEffect } from "react";
import { GameState } from "@/lib/gameConfig";
import { useTonConnectUI, useTonWallet } from "@tonconnect/ui-react";
import { Address } from "@ton/core";

interface BankSectionProps {
    gameState: GameState;
    tonPrice: number;
    onWithdraw: (address: string, amount: number) => void;
    onGenerateGasFee: () => Promise<boolean>;
}

const IconShare = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2">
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

const shortenAddress = (address: string) => {
    if (!address) return "";
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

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
    const rawAddress = wallet?.account?.address || "";
    const walletAddress = rawAddress
        ? Address.parse(rawAddress).toString({ urlSafe: true, bounceable: false })
        : "";

    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [loadingHistory, setLoadingHistory] = useState(false);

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
    }, [gameState.totalCoins]);

    const handleConnect = async () => {
        if (isConnected) {
            await tonConnectUI.disconnect();
        } else {
            await tonConnectUI.openModal();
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
    const COIN_TO_TON_RATE = 0.00001;

    const tonAmount = gameState.totalCoins * COIN_TO_TON_RATE;
    const usdAmount = tonAmount * tonPrice;
    const canWithdraw = gameState.totalCoins >= MINIMUM_WITHDRAWAL && (gameState.gasFeeEnergy || 0) >= 3;
    const progress = Math.min(100, (gameState.totalCoins / MINIMUM_WITHDRAWAL) * 100);

    return (
        <div className="bank-section">
            {/* Header */}
            <header className="section-header">
                <h1 className="title">BANK</h1>
                <p className="subtitle">LIQUIDITY TERMINAL // V.0.9</p>
            </header>

            {/* Total Assets Panel (Black) */}
            <div className="assets-panel">
                <div className="assets-label">TOTAL ASSETS (PTS)</div>
                <div className="assets-value">{gameState.totalCoins.toFixed(2)}</div>
                <div className="assets-subrow">
                    <div className="sub-item">
                        <span className="sub-label">WORTH (TON)</span>
                        <span className="sub-value teal">{tonAmount.toFixed(4)}</span>
                    </div>
                    <div className="sub-item">
                        <span className="sub-label">VALUE (USD)</span>
                        <span className="sub-value green">${usdAmount.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            {/* Connect Wallet Panel */}
            <div className="panel">
                <div className="panel-header">
                    <span>CONNECT WALLET</span>
                    <span className={`status-dot ${isConnected ? 'connected' : ''}`}></span>
                </div>
                <div className="wallet-status">
                    STATUS: <span className={isConnected ? 'green' : 'red'}>{isConnected ? 'CONNECTED' : 'DISCONNECTED'}</span>
                </div>
                <button className="btn-wallet" onClick={handleConnect}>
                    <IconWallet />
                    <span>{isConnected ? 'DISCONNECT WALLET' : 'CONNECT TON WALLET'}</span>
                </button>
            </div>

            {/* Referral Key Panel (Red accent) */}
            <div className="referral-panel">
                <div className="referral-content">
                    <div className="dots-col">
                        <span className="dot"></span>
                        <span className="dot"></span>
                        <span className="dot"></span>
                    </div>
                    <div className="referral-info">
                        <span className="referral-title">REFERRAL KEY</span>
                        <span className="referral-badge">REWARD: 50 PTS</span>
                    </div>
                </div>
                <button className="share-btn">
                    <IconShare />
                </button>
            </div>

            {/* Transmission Energy (Gas Fee) */}
            <div className="panel">
                <div className="panel-header">
                    <span>TRANSMISSION ENERGY (GAS FEE)</span>
                    <span className="badge">{gameState.gasFeeEnergy || 0}/3</span>
                </div>
                <div className="energy-cells">
                    {[0, 1, 2].map(i => (
                        <div key={i} className={`cell ${(gameState.gasFeeEnergy || 0) > i ? 'filled' : ''}`}></div>
                    ))}
                </div>
                <p className="energy-info">Generate energy to process blockchain transaction</p>
                <button
                    className={`btn-generate ${(gameState.gasFeeEnergy || 0) >= 3 ? 'disabled' : ''}`}
                    onClick={onGenerateGasFee}
                    disabled={(gameState.gasFeeEnergy || 0) >= 3}
                >
                    {(gameState.gasFeeEnergy || 0) >= 3
                        ? 'ENERGY FULL'
                        : `GENERATE ENERGY (WATCH AD ${(gameState.gasFeeEnergy || 0) + 1}/3)`
                    }
                </button>
            </div>

            {/* Outbound Transfer */}
            <div className="panel">
                <div className="panel-header">
                    <span>OUTBOUND TRANSFER</span>
                    <span>{(progress).toFixed(1)}% CHARGED</span>
                </div>
                {!canWithdraw && (
                    <p className="warning">⚡ Generate Gas Fee Energy First</p>
                )}
                <button
                    className={`btn-withdraw ${canWithdraw && isConnected ? 'active' : 'disabled'}`}
                    onClick={handleWithdraw}
                    disabled={!canWithdraw || isWithdrawing || !isConnected}
                >
                    {isWithdrawing ? "PROCESSING..." : "NEED GAS ENERGY"}
                </button>
            </div>

            {/* Transaction Log */}
            <div className="panel">
                <div className="panel-header-simple">TRANSACTION LOG</div>
                <div className="log-container">
                    {loadingHistory && <div className="log-empty">Loading...</div>}
                    {!loadingHistory && history.length === 0 && <div className="log-empty">NO RECORDS FOUND</div>}
                    {history.map(item => (
                        <div key={item.id} className="log-row">
                            <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                            <span>{item.amount} PTS</span>
                            <span className={`status ${item.status}`}>{item.status.toUpperCase()}</span>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .bank-section {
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

                /* Assets Panel */
                .assets-panel {
                    background: #1D1D1D;
                    color: white;
                    padding: 20px;
                }
                .assets-label {
                    font-family: var(--font-mono);
                    font-size: 0.6rem;
                    color: #888;
                    margin-bottom: 8px;
                }
                .assets-value {
                    font-family: var(--font-poster);
                    font-size: 2.5rem;
                    line-height: 1;
                    margin-bottom: 16px;
                }
                .assets-subrow {
                    display: flex;
                    gap: 24px;
                }
                .sub-item {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }
                .sub-label {
                    font-family: var(--font-mono);
                    font-size: 0.55rem;
                    color: #666;
                }
                .sub-value {
                    font-family: var(--font-mono);
                    font-size: 0.9rem;
                }
                .sub-value.teal { color: #3E7A8C; }
                .sub-value.green { color: #06D6A0; }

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
                    margin-bottom: 12px;
                }
                .panel-header-simple {
                    font-family: var(--font-mono);
                    font-size: 0.65rem;
                    font-weight: bold;
                    color: #555;
                    letter-spacing: 0.5px;
                    margin-bottom: 12px;
                }
                .badge {
                    background: #D93025;
                    color: white;
                    padding: 2px 6px;
                    font-size: 0.6rem;
                }

                /* Wallet */
                .wallet-status {
                    font-family: var(--font-mono);
                    font-size: 0.7rem;
                    margin-bottom: 12px;
                    text-align: center;
                }
                .wallet-status .green { color: #06D6A0; font-weight: bold; }
                .wallet-status .red { color: #D93025; font-weight: bold; }
                .status-dot {
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background: #888;
                }
                .status-dot.connected { background: #06D6A0; }
                .btn-wallet {
                    width: 100%;
                    padding: 14px;
                    background: var(--color-ink);
                    color: white;
                    border: none;
                    font-family: var(--font-poster);
                    font-size: 0.9rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    cursor: pointer;
                }

                /* Referral Panel */
                .referral-panel {
                    background: #C65048;
                    border-left: 4px solid #7A3A35;
                    padding: 16px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .referral-content {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }
                .dots-col {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }
                .dot {
                    width: 6px;
                    height: 6px;
                    background: white;
                    opacity: 0.5;
                }
                .referral-info {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }
                .referral-title {
                    font-family: var(--font-poster);
                    font-size: 1rem;
                    color: white;
                }
                .referral-badge {
                    background: rgba(0,0,0,0.3);
                    color: white;
                    font-family: var(--font-mono);
                    font-size: 0.55rem;
                    padding: 2px 6px;
                    width: fit-content;
                }
                .share-btn {
                    background: none;
                    border: none;
                    color: white;
                    cursor: pointer;
                }

                /* Energy Cells */
                .energy-cells {
                    display: flex;
                    gap: 8px;
                    margin-bottom: 12px;
                }
                .cell {
                    flex: 1;
                    height: 16px;
                    background: #E0E0E0;
                    border: 1px solid #CCC;
                }
                .cell.filled {
                    background: #3E7A8C;
                }
                .energy-info {
                    font-size: 0.75rem;
                    color: #888;
                    text-align: center;
                    margin-bottom: 12px;
                }
                .btn-generate {
                    width: 100%;
                    padding: 14px;
                    background: #3E7A8C;
                    color: white;
                    border: none;
                    font-family: var(--font-poster);
                    font-size: 0.9rem;
                    cursor: pointer;
                }
                .btn-generate.disabled {
                    background: #CCC;
                    cursor: not-allowed;
                }

                /* Withdraw */
                .warning {
                    color: #D93025;
                    font-size: 0.75rem;
                    text-align: center;
                    margin-bottom: 12px;
                }
                .btn-withdraw {
                    width: 100%;
                    padding: 14px;
                    background: #E0E0E0;
                    color: #888;
                    border: none;
                    font-family: var(--font-poster);
                    font-size: 0.9rem;
                    cursor: not-allowed;
                }
                .btn-withdraw.active {
                    background: #06D6A0;
                    color: white;
                    cursor: pointer;
                }

                /* Log */
                .log-container {
                    min-height: 60px;
                }
                .log-empty {
                    font-family: var(--font-mono);
                    font-size: 0.75rem;
                    color: #AAA;
                    text-align: center;
                    padding: 20px 0;
                }
                .log-row {
                    display: flex;
                    justify-content: space-between;
                    padding: 8px 0;
                    border-bottom: 1px solid #EEE;
                    font-family: var(--font-mono);
                    font-size: 0.75rem;
                }
                .status.pending { color: #F5A524; }
                .status.paid { color: #06D6A0; }
                .status.rejected { color: #D93025; }
            `}</style>
        </div>
    );
};
