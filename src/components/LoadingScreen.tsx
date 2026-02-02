"use client";

import { useEffect, useState } from "react";

const BOOT_STEPS = [
    "INITIALIZING SYSTEM...",
    "LOADING ASSETS...",
    "VERIFYING INTEGRITY...",
    "ESTABLISHING LINK...",
    "WELCOME, OPERATOR."
];

export const LoadingScreen = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Progress Bar
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                const next = prev + Math.random() * 8; // Slightly faster/smoother
                return next >= 100 ? 100 : next;
            });
        }, 150);

        // Step Text
        const stepInterval = setInterval(() => {
            setCurrentStep(prev => (prev < BOOT_STEPS.length - 1 ? prev + 1 : prev));
        }, 800);

        return () => {
            clearInterval(progressInterval);
            clearInterval(stepInterval);
        };
    }, []);

    return (
        <div className="boot-container">
            {/* Subtle Vignette */}
            <div className="vignette"></div>

            <div className="center-content">
                <div className="logo-section">
                    <h1 className="logo">SCRAP.OS</h1>
                    <div className="separator"></div>
                    <p className="subtitle">REBOOT SEQUENCE // V.1.0</p>
                </div>

                <div className="loader-section">
                    <div className="status-text">
                        {BOOT_STEPS[currentStep]}
                        <span className="blink">_</span>
                    </div>

                    <div className="progress-track">
                        <div
                            className="progress-fill"
                            style={{ width: `${Math.min(progress, 100)}%` }}
                        />
                    </div>
                </div>
            </div>

            <style jsx>{`
                .boot-container {
                    position: fixed;
                    inset: 0;
                    background-color: #F5F0E6; /* Cream */
                    color: #1D1D1D; /* Dark */
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-family: 'JetBrains Mono', monospace;
                    z-index: 9999;
                }

                .vignette {
                    position: absolute;
                    inset: 0;
                    background: radial-gradient(circle, transparent 60%, rgba(0,0,0,0.05) 100%);
                    pointer-events: none;
                }

                .center-content {
                    text-align: center;
                    width: 300px;
                    display: flex;
                    flex-direction: column;
                    gap: 32px;
                    position: relative;
                    z-index: 10;
                    animation: fadeUp 0.5s ease-out;
                }

                .logo {
                    font-size: 3rem;
                    font-weight: 900;
                    letter-spacing: -2px;
                    margin: 0;
                    line-height: 1;
                }

                .separator {
                    width: 40px;
                    height: 4px;
                    background: #E76F51; /* Orange Accent */
                    margin: 12px auto;
                }

                .subtitle {
                    font-size: 0.7rem;
                    font-weight: 700;
                    letter-spacing: 2px;
                    color: #555;
                    opacity: 0.8;
                }

                .loader-section {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .status-text {
                    font-size: 0.75rem;
                    font-weight: 600;
                    height: 1.2em; /* Prevent layout shift */
                    color: #333;
                }

                .blink {
                    animation: blink 1s step-end infinite;
                    color: #E76F51;
                }

                .progress-track {
                    width: 100%;
                    height: 6px;
                    background: rgba(0,0,0,0.05);
                    border-radius: 3px;
                    overflow: hidden;
                    position: relative;
                }

                .progress-fill {
                    height: 100%;
                    background: #1D1D1D;
                    transition: width 0.15s ease-out;
                }

                @keyframes blink {
                    50% { opacity: 0; }
                }

                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};
