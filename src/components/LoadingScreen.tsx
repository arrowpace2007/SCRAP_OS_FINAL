"use client";

import { useEffect, useState } from "react";

export const LoadingScreen = () => {
    const [dots, setDots] = useState("");

    useEffect(() => {
        const interval = setInterval(() => {
            setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
        }, 500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="loading-screen">
            <div className="terminal-loader">
                <span className="text">LOADING{dots}</span>
                <span className="cursor">_</span>
            </div>

            <style jsx>{`
                .loading-screen {
                    position: fixed;
                    inset: 0;
                    background: #F5F0E6;
                    color: #1D1D1D;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                }

                .terminal-loader {
                    font-family: 'Share Tech Mono', monospace;
                    font-size: 2rem;
                    font-weight: 700;
                    letter-spacing: 2px;
                    display: flex;
                    align-items: center;
                }

                .text {
                    display: inline-block;
                    min-width: 160px; /* Prevent jitter */
                }

                .cursor {
                    animation: blink 1s step-end infinite;
                    color: #E63946;
                    margin-left: 4px;
                }

                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0; }
                }
            `}</style>
        </div>
    );
};
