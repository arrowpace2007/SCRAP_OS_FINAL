"use client";

import { useEffect, useState } from "react";

export const LoadingScreen = () => {
    return (
        <div className="loading-screen">
            <div className="loader-content">
                <div className="bauhaus-loader">
                    <div className="c-center"></div>
                    <div className="orbit-path">
                        <div className="c-orbit"></div>
                    </div>
                </div>

                <h1 className="title">TON MINER</h1>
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

                .loader-content {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 30px;
                }

                .bauhaus-loader {
                    position: relative;
                    width: 80px;
                    height: 80px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .c-center {
                    width: 20px;
                    height: 20px;
                    background: #1D1D1D;
                    border-radius: 50%;
                }

                .orbit-path {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    border: 2px solid rgba(29, 29, 29, 0.1);
                    border-radius: 50%;
                    animation: spin 2s linear infinite;
                }

                .c-orbit {
                    position: absolute;
                    top: -6px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 12px;
                    height: 12px;
                    background: #E63946;
                    border-radius: 50%;
                    box-shadow: 0 0 10px rgba(230, 57, 70, 0.4);
                }

                .title {
                    font-family: 'Rajdhani', sans-serif;
                    font-size: 1.5rem;
                    font-weight: 700;
                    letter-spacing: 4px;
                    margin: 0;
                    opacity: 0.8;
                    animation: fadePulse 2s ease-in-out infinite;
                }

                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }

                @keyframes fadePulse {
                    0%, 100% { opacity: 0.5; }
                    50% { opacity: 1; }
                }
            `}</style>
        </div>
    );
};
