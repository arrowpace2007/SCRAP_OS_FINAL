"use client";

import { FC } from "react";

type TabType = "lab" | "earn" | "boost" | "network" | "bank";

interface BottomNavProps {
    activeTab: TabType;
    onTabChange: (tab: TabType) => void;
}

// SVG Icons (Reused but contextually different)
const IconTerminal = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12zM0 0h24v24H0z" fill="none" />
        <path d="M12 10l-2-2-6 6 1.41 1.41L10 10.83l2 2 2-2 2 2 1.41-1.41L12 8z" opacity="0" />
        <path d="M6.41 15.41L10 11.83l2 2 2-2 2 2 1.41-1.41L12 10l-2-2-5 5z" />
    </svg>
);

const IconSupply = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
    </svg>
);

const IconModules = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
    </svg>
);

const IconNetwork = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    </svg>
);

const IconVault = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z" />
    </svg>
);

export const BottomNav: FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
    return (
        <nav className="bottom-nav">
            <button
                className={`nav-item ${activeTab === "lab" ? "active" : ""}`}
                onClick={() => onTabChange("lab")}
            >
                <IconTerminal />
                {activeTab === "lab" && <span>TERMINAL</span>}
            </button>

            <button
                className={`nav-item ${activeTab === "earn" ? "active" : ""}`}
                onClick={() => onTabChange("earn")}
            >
                <IconSupply />
                {activeTab === "earn" && <span>SUPPLY</span>}
            </button>

            <button
                className={`nav-item ${activeTab === "boost" ? "active" : ""}`}
                onClick={() => onTabChange("boost")}
            >
                <IconModules />
                {activeTab === "boost" && <span>MODULES</span>}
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
                <IconVault />
                {activeTab === "bank" && <span>VAULT</span>}
            </button>
            <style jsx>{`
                .nav-item {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    min-width: 32px;
                    border: none;
                    background: transparent;
                    color: #8B8B8B;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 8px 4px;
                    cursor: pointer;
                    outline: none;
                }
                .nav-item:hover {
                    color: #1D1D1D;
                    background: rgba(0,0,0,0.05);
                    border-radius: 12px;
                }
                .nav-item.active {
                    flex-grow: 2.5;
                    background: #1D1D1D;
                    color: #F5F0E6;
                    border-radius: 12px;
                    padding: 8px 12px;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.15);
                }
                .nav-item span {
                    font-size: 0.6rem;
                    font-weight: 800;
                    letter-spacing: 0.5px;
                    margin-left: 6px;
                    white-space: nowrap;
                    overflow: hidden;
                    text-transform: uppercase;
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
