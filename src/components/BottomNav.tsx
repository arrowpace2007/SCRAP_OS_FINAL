"use client";

import { FC } from "react";

interface BottomNavProps {
    activeTab: "lab" | "boost" | "bank";
    onTabChange: (tab: "lab" | "boost" | "bank") => void;
}

// Simple SVG Icons
const IconLab = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 3H15V5H9V3ZM9 7H15V11L19 17V19H5V17L9 11V7Z" />
    </svg>
);

const IconBoost = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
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
                <span>LAB</span>
            </button>

            <button
                className={`nav-item ${activeTab === "boost" ? "active" : ""}`}
                onClick={() => onTabChange("boost")}
            >
                <IconBoost />
                <span>BOOST</span>
            </button>

            <button
                className={`nav-item ${activeTab === "bank" ? "active" : ""}`}
                onClick={() => onTabChange("bank")}
            >
                <IconBank />
                <span>BANK</span>
            </button>

            <style jsx>{`
         /* Using global styles but forcing icon alignment */
         .nav-item {
            gap: 8px;
         }
      `}</style>
        </nav>
    );
};
