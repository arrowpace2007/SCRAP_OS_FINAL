"use client";

import { FC, useState, useCallback, useEffect } from "react";
import { IconZap, IconTicket } from "./Icons";

interface ProbabilityModuleProps {
    onSpin: (reward: { type: "coins" | "wakeup" | "ticket"; amount?: number }) => void;
    canSpin: boolean;
    cooldownRemaining: number;
    onBeforeSpin?: () => Promise<boolean>;
}

// 8 Unique Bauhaus/Technical Colors
const SECTORS = [
    { label: "0.5", type: "coins" as const, amount: 0.5, color: "#E63946", text: "#F5F0E6" }, // Red
    { label: "1.0", type: "coins" as const, amount: 1, color: "#457B9D", text: "#F5F0E6" },   // Steel Blue
    { label: "2.0", type: "coins" as const, amount: 2, color: "#E9C46A", text: "#1D1D1D" },   // Yellow
    { label: "3.0", type: "coins" as const, amount: 3, color: "#2A9D8F", text: "#F5F0E6" },   // Teal
    { label: "5.0", type: "coins" as const, amount: 5, color: "#F5F0E6", text: "#1D1D1D" },   // White
    { label: "RST", type: "wakeup" as const, color: "#1D1D1D", text: "#F5F0E6" },             // Black - Will render Icon
    { label: "TCK", type: "ticket" as const, color: "#F4A261", text: "#1D1D1D" },            // Orange - Ticket (was 10)
    { label: "20", type: "coins" as const, amount: 20, color: "#9B2226", text: "#F5F0E6" },    // Dark Red (was JP)
];

// Helper to create pie slice path
const getSectorPath = (index: number, total: number, r: number) => {
    const startAngle = (index * 360) / total;
    const endAngle = ((index + 1) * 360) / total;

    // Convert to radians, subtract 90deg to start at 12 o'clock
    const startRad = (startAngle - 90) * (Math.PI / 180);
    const endRad = (endAngle - 90) * (Math.PI / 180);

    const x1 = 50 + 50 * Math.cos(startRad);
    const y1 = 50 + 50 * Math.sin(startRad);
    const x2 = 50 + 50 * Math.cos(endRad);
    const y2 = 50 + 50 * Math.sin(endRad);

    return `M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`;
};

export const ProbabilityModule: FC<ProbabilityModuleProps> = ({ onSpin, canSpin, cooldownRemaining, onBeforeSpin }) => {
    const [isSpinning, setIsSpinning] = useState(false);
    const [rotation, setRotation] = useState(0);
    const [winResult, setWinResult] = useState<{ label: string | JSX.Element, amount?: number } | null>(null);

    const handleSpin = useCallback(async () => {
        if (isSpinning || !canSpin) return;

        if (onBeforeSpin) {
            const allowed = await onBeforeSpin();
            if (!allowed) return;
        }

        setIsSpinning(true);
        setWinResult(null);

        // Mock random winner
        const winningIndex = Math.floor(Math.random() * SECTORS.length);
        const sectorAngle = 360 / SECTORS.length;

        const extraSpins = 5 * 360;
        const simpleTarget = rotation + extraSpins + (360 - (winningIndex * sectorAngle)) - (sectorAngle / 2);

        setRotation(simpleTarget);

        setTimeout(() => {
            setIsSpinning(false);
            const won = SECTORS[winningIndex];
            let displayLabel: string | JSX.Element = won.label;
            if (won.type === "wakeup") displayLabel = <IconZap size={32} />;
            if (won.type === "ticket") displayLabel = <IconTicket size={32} />;

            setWinResult({ label: displayLabel, amount: won.amount }); // Fixed: setWinResult expects amount?
            onSpin({
                type: won.type,
                amount: won.amount
            });
        }, 4000);
    }, [isSpinning, canSpin, rotation, onSpin, onBeforeSpin]);

    return (
        <div className="bauhaus-module">
            <div className="module-header text-tech">
                <span>KINETIC PROBABILITY</span>
                <span>{canSpin ? "READY" : "LOCKED"}</span>
            </div>

            <div className="art-frame">
                {/* Layer 2: SVG Kinetic Rotor */}
                <div
                    className="kinetic-rotor"
                    style={{
                        transform: `rotate(${rotation}deg)`,
                        transition: isSpinning ? "transform 4s cubic-bezier(0.15, 0.85, 0.35, 1)" : "none"
                    }}
                >
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                        {SECTORS.map((sector, i) => {
                            const centerAngle = (i * 45) + 22.5 - 90;
                            const rad = centerAngle * (Math.PI / 180);
                            const tx = 50 + 32 * Math.cos(rad); // Moved inward slightly
                            const ty = 50 + 32 * Math.sin(rad);

                            return (
                                <g key={i}>
                                    <path d={getSectorPath(i, 8, 50)} fill={sector.color} stroke="#1d1d1d" strokeWidth="1" />
                                    {sector.type === "wakeup" || sector.type === "ticket" ? (
                                        <g transform={`translate(${tx - 5}, ${ty - 5}) rotate(${centerAngle + 90}, 5, 5)`}>
                                            {sector.type === "wakeup" ? (
                                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={sector.text} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                                                </svg>
                                            ) : (
                                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={sector.text} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                                                </svg>
                                            )}
                                        </g>
                                    ) : (
                                        <text
                                            x={tx}
                                            y={ty}
                                            fill={sector.text}
                                            fontSize="8"
                                            fontFamily="Orbitron, monospace"
                                            fontWeight="900"
                                            textAnchor="middle"
                                            dominantBaseline="middle"
                                            transform={`rotate(${centerAngle + 90}, ${tx}, ${ty})`}
                                        >
                                            {sector.label}
                                        </text>
                                    )}
                                </g>
                            );
                        })}
                    </svg>
                </div>

                {/* Layer 3: Central Overlay & Result */}
                <div className="center-stack">
                    <div className="geo-circle c-inner-rim"></div>

                    {/* Dynamic Center Result */}
                    <div className="geo-circle c-center-display">
                        {winResult ? (
                            <div className="result-pop">
                                <span className="res-val">{winResult.label}</span>
                            </div>
                        ) : (
                            <div className="c-status-dot"></div>
                        )}
                    </div>

                    <div className="pointer-arrow"></div>
                </div>
            </div>

            <button
                className={`btn btn-full ${canSpin ? "btn-primary" : ""}`}
                onClick={handleSpin}
                disabled={!canSpin || isSpinning}
            >
                {isSpinning ? "SPINNING..." : canSpin ? "SPIN WHEEL" : `COOLDOWN: ${Math.ceil(cooldownRemaining)} s`}
            </button>

            <style jsx>{`
        .bauhaus-module {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .module-header {
          display: flex;
          justify-content: space-between;
          border-bottom: 2px solid #1D1D1D;
          padding-bottom: 8px;
          font-size: 0.7rem;
          letter-spacing: 1px;
        }

        .art-frame {
            position: relative;
            width: 260px;
            height: 260px;
            margin: 20px auto;
            border: 6px solid #1D1D1D;
            background: #F5F0E6;
            overflow: hidden;
            border-radius: 50%;
            box-shadow: 4px 4px 0px rgba(29,29,29,0.2);
        }

        .kinetic-rotor {
            position: absolute;
            top: 0; left: 0;
            width: 100%; height: 100%;
            border-radius: 50%;
            z-index: 2;
        }

        .center-stack {
            position: absolute;
            top: 50%; left: 50%;
            transform: translate(-50%, -50%);
            z-index: 3;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100%; height: 100%;
            pointer-events: none;
        }

        .geo-circle {
            position: absolute;
            border-radius: 50%;
            border: 3px solid #1D1D1D;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        /* Simplified Center Rim */
        .c-inner-rim {
            width: 80px; height: 80px;
            background: #F5F0E6;
            z-index: 4;
            box-shadow: 0 0 0 4px rgba(0,0,0,0.05);
        }

        .c-center-display {
           width: 50px; height: 50px;
           background: #1D1D1D;
           color: #F5F0E6;
           z-index: 5;
           border: none;
        }

        .c-status-dot {
           width: 16px; height: 16px;
           background: #E63946;
           border-radius: 50%;
           animation: pulse-red 2s infinite;
        }

        .result-pop {
           display: flex;
           flex-direction: column;
           align-items: center;
           line-height: 1;
           animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .res-val { font-size: 1.4rem; font-weight: 700; color: #E63946; }

        /* New Arrow Pointer */
        .pointer-arrow {
            position: absolute;
            top: 10px;
            width: 0; 
            height: 0; 
            border-left: 10px solid transparent;
            border-right: 10px solid transparent;
            border-top: 16px solid #1D1D1D;
            z-index: 10;
            filter: drop-shadow(0 2px 0 rgba(0,0,0,0.1));
        }

        @keyframes popIn {
           from { transform: scale(0); }
           to { transform: scale(1); }
        }
        
        @keyframes pulse-red {
            0% { opacity: 0.8; transform: scale(0.95); }
            50% { opacity: 1; transform: scale(1.05); }
            100% { opacity: 0.8; transform: scale(0.95); }
        }
      `}</style>
        </div>
    );
};
