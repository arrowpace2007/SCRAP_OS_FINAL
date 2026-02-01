"use client";

import { FC } from "react";
import { IconBattery, IconGraph, IconStorage, IconSpin, IconBank } from "@/components/Icons";

interface HowToPlayModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const HowToPlayModal: FC<HowToPlayModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>HOW TO PLAY</h2>
                    <button className="close-btn" onClick={onClose}>×</button>
                </div>

                <div className="modal-body">
                    <div className="instruction-block">
                        <div className="icon-box battery"><IconBattery /></div>
                        <div className="text">
                            <h3>BATTERY</h3>
                            <p>Your mining time. When depleted, watch an ad or pay coins to recharge.</p>
                        </div>
                    </div>

                    <div className="instruction-block">
                        <div className="icon-box speed"><IconGraph /></div>
                        <div className="text">
                            <h3>MINING SPEED</h3>
                            <p>How fast you earn PTS per second. Upgrade in BOOST to increase.</p>
                        </div>
                    </div>

                    <div className="instruction-block">
                        <div className="icon-box storage"><IconStorage /></div>
                        <div className="text">
                            <h3>STORAGE</h3>
                            <p>Maximum PTS capacity. Collect before full to save your earnings!</p>
                        </div>
                    </div>

                    <div className="instruction-block">
                        <div className="icon-box spin"><IconSpin /></div>
                        <div className="text">
                            <h3>PROBABILITY MODULE</h3>
                            <p>Spin every 3 minutes for bonus PTS or instant battery recharge.</p>
                        </div>
                    </div>

                    <div className="instruction-block">
                        <div className="icon-box bank"><IconBank /></div>
                        <div className="text">
                            <h3>WITHDRAWALS</h3>
                            <p>Go to the BANK tab to withdraw your collected PTS to your wallet.</p>
                        </div>
                    </div>
                </div>

                <div className="modal-footer">
                    <button className="btn-got-it" onClick={onClose}>GOT IT!</button>
                </div>
            </div>

            <style jsx>{`
                .modal-overlay {
                    position: fixed;
                    inset: 0;
                    background: rgba(0,0,0,0.8);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 1000;
                    padding: 20px;
                }

                .modal-content {
                    background: #F5F0E6;
                    border: 4px solid #1D1D1D;
                    max-width: 400px;
                    width: 100%;
                    box-shadow: 8px 8px 0px #1D1D1D;
                }

                .modal-header {
                    background: #1D1D1D;
                    color: #F5F0E6;
                    padding: 16px 20px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .modal-header h2 {
                    font-family: var(--font-header);
                    font-weight: 900;
                    font-size: 1.5rem;
                    letter-spacing: 2px;
                }

                .close-btn {
                    background: none;
                    border: none;
                    color: #F5F0E6;
                    font-size: 2rem;
                    cursor: pointer;
                    line-height: 1;
                }

                .modal-body {
                    padding: 20px;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                }

                .instruction-block {
                    display: flex;
                    gap: 16px;
                    align-items: flex-start;
                }

                .icon-box {
                    width: 48px;
                    height: 48px;
                    border: 2px solid #1D1D1D;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.5rem;
                    flex-shrink: 0;
                }

                .icon-box.battery { background: #F4A261; }
                .icon-box.speed { background: #E63946; color: white; }
                .icon-box.storage { background: #457B9D; color: white; }
                .icon-box.spin { background: #2A9D8F; color: white; }
                .icon-box.bank { background: #1D1D1D; color: white; }

                .text h3 {
                    font-family: var(--font-header);
                    font-weight: 900;
                    font-size: 1rem;
                    margin-bottom: 4px;
                }

                .text p {
                    font-size: 0.8rem;
                    color: #666;
                    line-height: 1.3;
                }

                .modal-footer {
                    padding: 16px 20px;
                    border-top: 2px solid #1D1D1D;
                }

                .btn-got-it {
                    width: 100%;
                    background: #1D1D1D;
                    color: #F5F0E6;
                    border: none;
                    padding: 14px;
                    font-family: var(--font-header);
                    font-weight: 900;
                    font-size: 1rem;
                    letter-spacing: 2px;
                    cursor: pointer;
                }

                .btn-got-it:active {
                    background: #E63946;
                }
            `}</style>
        </div>
    );
};
