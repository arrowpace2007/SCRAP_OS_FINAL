"use client";

import { FC, useState } from "react";
import { GameState } from "@/lib/gameConfig";
import { HowToPlayModal } from "@/components/HowToPlayModal";
import { ClaimModal } from "@/components/ClaimModal";

/* 
  RADICAL REDESIGN: THE CONSTRUCTOR
  A Neo-Constructivist Poster Interface
*/

interface LabSectionProps {
    gameState: GameState;
    levelConfig: { coinRate: number; capacity: number; wakeTime: number };
    onCollect: (multiplier: number) => void;
    onWakeUp: (method: "ad" | "coins") => void;
    onOverdrive?: () => Promise<boolean>;
}

export const LabSection: FC<LabSectionProps> = ({
    gameState,
    levelConfig,
    onCollect,
    onWakeUp,
    onOverdrive,
}) => {
    const [showHowToPlay, setShowHowToPlay] = useState(false);
    const [showClaimModal, setShowClaimModal] = useState(false);

    const isOverdriveActive = gameState.overdriveEndTime ? gameState.overdriveEndTime > Date.now() : false;
    const currentSpeed = levelConfig.coinRate * (isOverdriveActive ? 2 : 1);
    const bufferPercent = Math.min((gameState.currentCoins / levelConfig.capacity) * 100, 100);

    return (
        <div className="poster-grid">
            {/* ROW 1: THE HEADLINE (Massive Vertical Text on Mobile, Horizontal on Desktop) */}
            <div className="poster-cell col-span-12" style={{ borderBottom: "var(--border-ink)", padding: "var(--space-xl) var(--space-lg)" }}>
                <h1 className="type-massive">
                    SCRAP
                    <br />
                    <span style={{ color: "var(--color-red)" }}>.OS</span>
                </h1>
                <div className="label-vertical">SYSTEM_V1.0</div>
            </div>

            {/* ROW 2: THE MACHINE VISUALIZATION (Left) & STATS (Right) */}

            {/* The Constructor Unit (Abstract Geometric Art) */}
            <div className="poster-cell col-span-12 md:col-span-8" style={{ minHeight: "400px", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", position: "relative" }}>
                <div style={{ position: "absolute", top: "var(--space-md)", left: "var(--space-md)", fontFamily: "var(--font-mono)", fontSize: "12px" }}>
                    FIGURE_01: THE_CONSTRUCTOR
                </div>

                {/* Geometric Composition */}
                <div style={{ position: "relative", width: "260px", height: "260px" }}>
                    {/* Circle (Base) */}
                    <div style={{
                        position: "absolute",
                        inset: 0,
                        border: "var(--border-ink)",
                        borderRadius: "50%",
                        background: gameState.isAwake ? "var(--color-paper-light)" : "var(--color-ink)",
                        transition: "all 0.5s ease"
                    }}></div>

                    {/* Triangle (Active Indicator) - Rotates */}
                    <div style={{
                        position: "absolute",
                        top: "50%", left: "50%",
                        width: 0, height: 0,
                        borderLeft: "60px solid transparent",
                        borderRight: "60px solid transparent",
                        borderBottom: "120px solid var(--color-red)",
                        transform: `translate(-50%, -50%) rotate(${gameState.isAwake ? '0deg' : '180deg'})`,
                        transition: "transform 0.5s cubic-bezier(0.3, 1.5, 0.7, 1)",
                        opacity: gameState.isAwake ? 1 : 0.5,
                        filter: "mix-blend-mode: multiply"
                    }}>
                        {gameState.isAwake && (
                            <div className="animate-spin-slow" style={{
                                position: "absolute", top: "40px", left: "-20px", width: "40px", height: "40px",
                                background: "var(--color-yellow)", borderRadius: "50%"
                            }}></div>
                        )}
                    </div>

                    {/* Square (Buffer Fill) - Scales */}
                    <div style={{
                        position: "absolute",
                        bottom: "-20px", right: "-20px",
                        width: "100px", height: "100px",
                        background: "var(--color-blue)",
                        transform: `scale(${bufferPercent / 100})`,
                        transformOrigin: "bottom right",
                        transition: "transform 0.3s ease",
                        zIndex: 10
                    }}>
                        <div style={{ color: "white", padding: "4px", fontSize: "10px", fontFamily: "var(--font-mono)" }}>
                            {Math.floor(bufferPercent)}%
                        </div>
                    </div>
                </div>
            </div>

            {/* The Data Column */}
            <div className="poster-cell col-span-12 md:col-span-4" style={{ display: "flex", flexDirection: "column", gap: "var(--space-lg)", background: "var(--color-paper-light)" }}>

                {/* Metric 1: Balance */}
                <div>
                    <span className="ui-label" style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: "1px" }}>OPERATOR_BALANCE</span>
                    <div className="type-super" style={{ fontSize: "2.5rem" }}>
                        {gameState.totalCoins.toFixed(2)}
                    </div>
                    <div style={{ height: "4px", width: "100%", background: "var(--color-ink)", marginTop: "8px" }}></div>
                </div>

                {/* Metric 2: Rate */}
                <div>
                    <span className="ui-label" style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: "1px" }}>PRODUCTION_RATE</span>
                    <div className="type-super" style={{ fontSize: "1.5rem", color: "var(--color-blue)" }}>
                        {currentSpeed.toFixed(3)} /S
                    </div>
                </div>

                {/* Metric 3: Time */}
                <div>
                    <span className="ui-label" style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: "1px" }}>POWER_CELL</span>
                    <div className="type-super" style={{ fontSize: "1.5rem", color: gameState.isAwake ? "var(--color-ink)" : "var(--color-red)" }}>
                        {gameState.isAwake ? `${Math.ceil(gameState.wakeTimeRemaining / 60)} MIN` : "DRAINED"}
                    </div>
                </div>
            </div>

            {/* ROW 3: CONTROLS (The Ribbons) */}
            <div className="poster-cell col-span-12" style={{ padding: 0, display: "flex", flexDirection: "column" }}>

                {gameState.isAwake ? (
                    <>
                        <button
                            className="btn-ribbon primary"
                            style={{ width: "100%", justifyContent: "space-between" }}
                            onClick={() => setShowClaimModal(true)}
                            disabled={gameState.currentCoins <= 0}
                        >
                            <span>CONSTRUCT_TRANSFER</span>
                            <span>→</span>
                        </button>

                        {/* Overdrive Ribbon */}
                        {onOverdrive && (!gameState.overdriveEndTime || gameState.overdriveEndTime <= Date.now()) && (
                            <button
                                className="btn-ribbon hazard"
                                style={{ width: "100%", justifyContent: "space-between", borderTop: "2px solid var(--color-ink)" }}
                                onClick={onOverdrive}
                            >
                                <span>ENGAGE_OVERDRIVE // 2X</span>
                                <span>⚡</span>
                            </button>
                        )}
                        {gameState.overdriveEndTime && gameState.overdriveEndTime > Date.now() && (
                            <div className="btn-ribbon hazard" style={{ width: "100%", justifyContent: "center", borderTop: "2px solid var(--color-ink)", cursor: "default" }}>
                                OVERDRIVE ACTIVE ({((gameState.overdriveEndTime - Date.now()) / 1000 / 60).toFixed(0)}M)
                            </div>
                        )}
                    </>
                ) : (
                    /* Offline State - Massive Red Block */
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
                        <button
                            className="btn-ribbon primary"
                            style={{ height: "100px", borderRight: "2px solid var(--color-ink)" }}
                            onClick={() => onWakeUp("ad")}
                        >
                            RECHARGE (AD)
                        </button>
                        <button
                            className="btn-ribbon action"
                            style={{ height: "100px" }}
                            onClick={() => onWakeUp("coins")}
                        >
                            PAY {(gameState.level * 10).toFixed(0)} PTS
                        </button>
                    </div>
                )}
            </div>

            {/* Help Marker */}
            <div
                className="poster-cell col-span-12"
                style={{ textAlign: "center", cursor: "pointer", borderBottom: "none", background: "var(--color-yellow)" }}
                onClick={() => setShowHowToPlay(true)}
            >
                <span style={{ fontFamily: "var(--font-poster)", fontWeight: "bold", fontSize: "14px" }}>GUIDE_V1.0</span>
            </div>

            {/* Modals reuse existing logic but will need styling updates later */}
            <HowToPlayModal isOpen={showHowToPlay} onClose={() => setShowHowToPlay(false)} />
            <ClaimModal
                isOpen={showClaimModal}
                onClose={() => setShowClaimModal(false)}
                amount={gameState.currentCoins}
                onClaim={(method) => {
                    onCollect(method === "double" ? 2 : 1);
                    setShowClaimModal(false);
                }}
            />

            <style jsx>{`
                .animate-spin-slow {
                    animation: spin 3s linear infinite;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};
