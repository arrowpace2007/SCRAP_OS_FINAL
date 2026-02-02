"use client";

import { useEffect, useState } from "react";

const SYSTEM_LOGS = [
    "INIT_KERNEL_V4.2...",
    "MOUNTING_VIRTUAL_VOLUMES...",
    "BYPASSING_SECURITY_GATEWAY...",
    "ALLOCATING_MEMORY_BLOCKS [64TB]...",
    "LOADING_DRIVER: NEURAL_LINK...",
    "PREFETCHING_ASSETS...",
    "OPTIMIZING_RENDER_PIPELINE...",
    "CHECKING_INTEGRITY: PASSED",
    "ESTABLISHING_UPLINK: PORT_3000...",
    "CONNECTING_TO_MAIN_FRAME...",
    "ACCESS_GRANTED."
];

export const LoadingScreen = () => {
    const [logs, setLogs] = useState<string[]>([]);
    const [progress, setProgress] = useState(0);

    // Sequence Effect
    useEffect(() => {
        let logIndex = 0;
        const logInterval = setInterval(() => {
            if (logIndex < SYSTEM_LOGS.length) {
                setLogs(prev => [...prev, SYSTEM_LOGS[logIndex]]);
                logIndex++;
            }
        }, 300);

        const progressInterval = setInterval(() => {
            setProgress(prev => {
                const next = prev + Math.random() * 5;
                return next >= 100 ? 100 : next;
            });
        }, 150);

        return () => {
            clearInterval(logInterval);
            clearInterval(progressInterval);
        };
    }, []);

    return (
        <div className="boot-container">
            <div className="crt-overlay"></div>
            <div className="scanline"></div>

            <div className="terminal-content">
                {/* Header */}
                <div className="terminal-header">
                    <div className="header-left">
                        <h1>SCRAP.OS <span className="blink">_</span></h1>
                        <p className="sub-header">KERNEL V.4.2 // BUILD 2088</p>
                    </div>
                    <div className="header-right">
                        <div className="system-stat">MEM: 64TB OK</div>
                        <div className="system-stat">GPU: NEURAL_X</div>
                        <div className="system-stat">CPU: QUANTUM_8</div>
                    </div>
                </div>

                <div className="separator">------------------------------------------------</div>

                {/* Main Log Area */}
                <div className="log-area">
                    {logs.map((log, i) => (
                        <div key={i} className="log-line">
                            <span className="prefix">{">"}</span>
                            <span className="message">{log}</span>
                            {i === logs.length - 1 && <span className="cursor">█</span>}
                        </div>
                    ))}
                </div>

                {/* Footer / Progress */}
                <div className="terminal-footer">
                    <div className="status-row">
                        <span>SYSTEM_STATUS: <span className="status-ok">ONLINE</span></span>
                        <span>SECUR_LEVEL: <span className="status-warn">LOW</span></span>
                    </div>

                    <div className="progress-container">
                        <div className="progress-bar" style={{ width: `${Math.min(progress, 100)}%` }}>
                            <div className="progress-glitch"></div>
                        </div>
                    </div>
                    <div className="progress-text">
                        LOADING_MODULES... {Math.min(progress, 100).toFixed(0)}%
                    </div>
                </div>
            </div>

            <style jsx>{`
                .boot-container {
                    position: fixed;
                    inset: 0;
                    background-color: #0A0A0A;
                    color: #E76F51; /* Primary Orange/Rust */
                    font-family: 'Share Tech Mono', monospace;
                    z-index: 9999;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    overflow: hidden;
                }

                /* CRT Effects */
                .crt-overlay {
                    position: absolute;
                    inset: 0;
                    background: radial-gradient(circle, rgba(10,10,10,0) 60%, rgba(0,0,0,0.8) 100%);
                    pointer-events: none;
                    z-index: 10;
                }

                .scanline {
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(
                        to bottom,
                        rgba(255,255,255,0),
                        rgba(255,255,255,0) 50%,
                        rgba(0,0,0,0.1) 50%,
                        rgba(0,0,0,0.1)
                    );
                    background-size: 100% 4px;
                    pointer-events: none;
                    z-index: 11;
                    opacity: 0.6;
                }

                .terminal-content {
                    width: 90%;
                    max-width: 600px;
                    height: 80vh;
                    display: flex;
                    flex-direction: column;
                    position: relative;
                    z-index: 20;
                    border: 2px solid #E76F51;
                    padding: 24px;
                    box-shadow: 0 0 20px rgba(231, 111, 81, 0.2);
                    background: rgba(10, 10, 10, 0.95);
                }

                /* Header */
                .terminal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 8px;
                }

                h1 {
                    font-size: 2.5rem;
                    margin: 0;
                    line-height: 1;
                    font-weight: 700;
                    letter-spacing: -2px;
                    text-shadow: 2px 2px 0px #1D1D1D;
                }

                .sub-header {
                    font-size: 0.7rem;
                    opacity: 0.7;
                    margin-top: 4px;
                }

                .header-right {
                    text-align: right;
                    font-size: 0.65rem;
                    opacity: 0.8;
                    line-height: 1.4;
                    border-left: 2px solid #E76F51;
                    padding-left: 8px;
                }

                .separator {
                    font-size: 0.8rem;
                    opacity: 0.3;
                    margin-bottom: 20px;
                    overflow: hidden;
                    white-space: nowrap;
                }

                /* Log Area */
                .log-area {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                    font-size: 0.85rem;
                    overflow-y: hidden; /* Auto scroll naturally */
                }

                .log-line {
                    display: flex;
                    align-items: center;
                    animation: slideRight 0.1s ease-out;
                }

                .prefix {
                    margin-right: 8px;
                    opacity: 0.5;
                }

                .cursor {
                    display: inline-block;
                    width: 8px;
                    height: 14px;
                    background: #E76F51;
                    margin-left: 4px;
                    animation: blink 1s step-end infinite;
                }

                .blink {
                    animation: blink 1s step-end infinite;
                }

                /* Footer */
                .terminal-footer {
                    margin-top: 20px;
                    border-top: 2px solid #E76F51;
                    padding-top: 16px;
                }

                .status-row {
                    display: flex;
                    justify-content: space-between;
                    font-size: 0.7rem;
                    margin-bottom: 8px;
                    opacity: 0.8;
                }

                .status-ok { color: #2A9D8F; }
                .status-warn { color: #F4A261; }

                .progress-container {
                    height: 24px;
                    border: 2px solid #E76F51;
                    padding: 2px;
                    position: relative;
                }

                .progress-bar {
                    height: 100%;
                    background: #E76F51;
                    position: relative;
                    overflow: hidden;
                    transition: width 0.1s linear;
                }

                .progress-glitch {
                    position: absolute;
                    top: 0; left: 0; right: 0; bottom: 0;
                    background: linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.4) 50%, transparent 100%);
                    animation: shimmer 1s infinite linear;
                }

                .progress-text {
                    text-align: right;
                    font-size: 0.7rem;
                    margin-top: 4px;
                    font-weight: 700;
                }

                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0; }
                }

                @keyframes slideRight {
                    from { opacity: 0; transform: translateX(-10px); }
                    to { opacity: 1; transform: translateX(0); }
                }

                @keyframes shimmer {
                    from { transform: translateX(-100%); }
                    to { transform: translateX(100%); }
                }
            `}</style>
        </div>
    );
};
