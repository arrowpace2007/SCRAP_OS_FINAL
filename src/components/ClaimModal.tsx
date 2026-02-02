"use client";

import { FC } from "react";
import { IconCoins, IconAd } from "@/components/Icons";

interface ClaimModalProps {
    isOpen: boolean;
    onClose: () => void;
    onClaim: (method: "standard" | "double") => void;
    amount: number;
}

export const ClaimModal: FC<ClaimModalProps> = ({ isOpen, onClose, onClaim, amount }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>SECURE EXTRACTION</h2>
                    <button className="close-btn" onClick={onClose}>×</button>
                </div>

                <div className="modal-body">
                    <div className="p-4 text-center">
                        <p className="text-sm font-mono text-gray-500 mb-2">STORAGE CAPACITY REACHED</p>
                        <h3 className="text-4xl font-black mb-1">{amount.toFixed(0)} <span className="text-sm align-middle text-gray-400">PTS</span></h3>
                        <p className="text-xs text-gray-500">AVAILABLE FOR EXTRACTION</p>
                    </div>

                    <div className="action-grid">
                        <button
                            className="btn-double"
                            onClick={() => onClaim("double")}
                        >
                            <div className="badge">RECOMMENDED</div>
                            <span className="label">DOUBLE EXTRACTION</span>
                            <span className="value">{(amount * 2).toFixed(0)} PTS</span>
                            <div className="flex items-center justify-center gap-1 mt-1 text-xs opacity-80">
                                <IconAd /> <span>Watch Ad</span>
                            </div>
                        </button>

                        <button
                            className="btn-standard"
                            onClick={() => onClaim("standard")}
                        >
                            <span className="label">STANDARD EXTRACTION</span>
                            <span className="value">{amount.toFixed(0)} PTS</span>
                            <div className="flex items-center justify-center gap-1 mt-1 text-xs opacity-60">
                                <span>Instant Transfer</span>
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .modal-overlay {
                    position: fixed;
                    inset: 0;
                    background: rgba(0,0,0,0.85);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 2000;
                    padding: 20px;
                    backdrop-filter: blur(4px);
                }

                .modal-content {
                    background: #F5F0E6;
                    border: 4px solid #1D1D1D;
                    max-width: 360px;
                    width: 100%;
                    box-shadow: 12px 12px 0px #1D1D1D;
                    animation: slide-up 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }

                @keyframes slide-up {
                    from { transform: translateY(50px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }

                .modal-header {
                    background: #1D1D1D;
                    color: white;
                    padding: 16px 20px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .modal-header h2 {
                    font-family: var(--font-header);
                    font-weight: 900;
                    font-size: 1.1rem;
                    letter-spacing: 1px;
                }

                .close-btn {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 2rem;
                    line-height: 1;
                    cursor: pointer;
                }

                .modal-body {
                    padding: 20px;
                }

                .action-grid {
                    display: grid;
                    gap: 16px;
                }

                .btn-double {
                    background: #FFD166;
                    border: 3px solid #1D1D1D;
                    padding: 16px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    position: relative;
                    cursor: pointer;
                    transition: transform 0.1s;
                }

                .btn-double:active {
                    transform: scale(0.98);
                }

                .btn-standard {
                    background: white;
                    border: 3px solid #E5E5E5;
                    padding: 12px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    cursor: pointer;
                    color: #888;
                }
                
                .btn-standard:active {
                    background: #F0F0F0;
                }

                .badge {
                    position: absolute;
                    top: -12px;
                    right: 12px;
                    background: #E63946;
                    color: white;
                    font-size: 0.6rem;
                    font-weight: 900;
                    padding: 4px 8px;
                    border: 2px solid #1D1D1D;
                    transform: rotate(2deg);
                }

                .label {
                    font-family: var(--font-tech);
                    font-size: 0.7rem;
                    letter-spacing: 1px;
                    margin-bottom: 4px;
                    text-transform: uppercase;
                }

                .value {
                    font-family: var(--font-header);
                    font-size: 1.8rem;
                    font-weight: 900;
                    line-height: 1;
                    color: #1D1D1D;
                }
            `}</style>
        </div>
    );
};
