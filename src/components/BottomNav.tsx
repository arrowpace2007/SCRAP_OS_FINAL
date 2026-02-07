"use client";

import { FC } from "react";

type TabType = "lab" | "earn" | "boost" | "network" | "bank";

interface BottomNavProps {
    activeTab: TabType;
    onTabChange: (tab: TabType) => void;
}

import { IconTerminal, IconSupply, IconModules, IconNetwork, IconVault } from "@/components/TechnicalIcons";

const navItems: { id: TabType; icon: typeof IconTerminal; label: string }[] = [
    { id: "lab", icon: IconTerminal, label: "TERMINAL" },
    { id: "earn", icon: IconSupply, label: "SUPPLY" },
    { id: "boost", icon: IconModules, label: "MODULES" },
    { id: "network", icon: IconNetwork, label: "NETWORK" },
    { id: "bank", icon: IconVault, label: "VAULT" },
];

export const BottomNav: FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
    return (
        <nav className="bottom-nav">
            {navItems.map(({ id, icon: Icon, label }) => {
                const isActive = activeTab === id;
                return (
                    <button
                        key={id}
                        className={`nav-item ${isActive ? "active" : ""}`}
                        onClick={() => onTabChange(id)}
                    >
                        <Icon size={20} />
                        {isActive && <span className="label">{label}</span>}
                    </button>
                );
            })}

            <style jsx>{`
                .bottom-nav {
                    position: fixed;
                    bottom: 16px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: calc(100% - 24px);
                    max-width: 400px;
                    height: 56px;
                    background: #F5F0E6;
                    border: 1px solid #E0E0E0;
                    display: flex;
                    justify-content: space-around;
                    align-items: center;
                    padding: 0 8px;
                    z-index: 100;
                }
                .nav-item {
                    height: 40px;
                    border: none;
                    background: transparent;
                    color: #AAA;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 0 12px;
                    cursor: pointer;
                    outline: none;
                    transition: all 0.15s ease;
                    gap: 6px;
                    border-radius: 20px;
                }
                .nav-item:hover {
                    color: var(--color-ink);
                }
                .nav-item.active {
                    background: var(--color-ink);
                    color: white;
                    padding: 0 16px;
                }
                .label {
                    font-family: var(--font-mono);
                    font-size: 0.65rem;
                    font-weight: bold;
                    letter-spacing: 0.5px;
                }
            `}</style>
        </nav>
    );
};
