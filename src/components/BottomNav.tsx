"use client";

import { FC } from "react";

type TabType = "lab" | "earn" | "boost" | "network" | "bank";

interface BottomNavProps {
    activeTab: TabType;
    onTabChange: (tab: TabType) => void;
}

// SVG Icons
const IconLab = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 3H15V5H9V3ZM9 7H15V11L19 17V19H5V17L9 11V7Z" />
    </svg>
);

const IconEarn = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
        <path d="M12 6l-4 8h3v4l4-8h-3z" />
    </svg>
);

const IconBoost = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
    </svg>
);

const IconNetwork = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    </svg>
);

const IconBank = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M2 20H22V22H2V20ZM4 12H6V19H4V12ZM9 12H11V19H9V12ZM13 12H15V19H13V12ZM19 12H21V19H19V12ZM12 2L2 7V9H22V7L12 2Z" />
    </svg>
);

export const BottomNav: FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
    return (
        <nav className="bottom-nav">
            <button
                className={`nav-item ${activeTab === "lab" ? "active" : ""}`}
                onClick={() => onTabChange("lab")}
            >
                <IconLab />
                {activeTab === "lab" && <span>LAB</span>}
            </button>

            <button
                className={`nav-item ${activeTab === "earn" ? "active" : ""}`}
                onClick={() => onTabChange("earn")}
            >
                <IconEarn />
                {activeTab === "earn" && <span>EARN</span>}
            </button>

            <button
                className={`nav-item ${activeTab === "boost" ? "active" : ""}`}
                onClick={() => onTabChange("boost")}
            >
                <IconBoost />
                {activeTab === "boost" && <span>BOOST</span>}
            </button>

            <button
                className={`nav-item ${activeTab === "network" ? "active" : ""}`}
                onClick={() => onTabChange("network")}
            >
                <IconNetwork />
                {activeTab === "network" && <span>NETWORK</span>}
            </button>

            <button
                className={`nav-item ${activeTab === "bank" ? "active" : ""}`}
                onClick={() => onTabChange("bank")}
            >
                <IconBank />
                {activeTab === "bank" && <span>BANK</span>}
            </button>
            <style jsx>{`
                .nav-item {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    min-width: 32px; /* Reduced min-width to allow more space for active tab */
                    border: none;
                    background: transparent;
                    color: #8B8B8B;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 8px 4px; /* Reduced side padding */
                    cursor: pointer;
                    outline: none;
                    -webkit-tap-highlight-color: transparent;
                }
                .nav-item:hover {
                    color: #1D1D1D;
                    background: rgba(0,0,0,0.05);
                    border-radius: 12px;
                }
                .nav-item.active {
                    flex-grow: 3; /* Increased growth factor */
                    background: #1D1D1D;
                    color: #F5F0E6;
                    border-radius: 12px;
                    padding: 8px 12px; /* Ensure padding for text */
                    box-shadow: 0 4px 10px rgba(0,0,0,0.15);
                }
                :global(.nav-item.active svg) {
                    min-width: 18px; /* Slightly smaller strict min-width if needed */
                    min-height: 18px;
                    flex-shrink: 0;
                }
                .nav-item span {
                    font-size: 0.65rem; /* Slightly smaller font */
                    font-weight: 800;
                    letter-spacing: -0.5px; /* Tighten text */
                    margin-left: 6px;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: clip; /* Try to show full text even if tight */
                    animation: fadeIn 0.3s ease;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateX(-5px); }
                    to { opacity: 1; transform: translateX(0); }
                }
            `}</style>
        </nav>
    );
};
