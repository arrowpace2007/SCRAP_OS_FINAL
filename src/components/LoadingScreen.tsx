"use client";

import { useEffect, useState } from "react";

const BOOT_SEQUENCE = [
    "SYSTEM ALERT: REBOOT SEQUENCE INITIATED...",
    "LOADING ASSETS...",
    "VERIFYING USER HASH...",
    "CONNECTING TO SCRAP.OS MAIN FRAME...",
    "ESTABLISHING SECURE LINK...",
    "CONNECTION ESTABLISHED."
];

export default function LoadingScreen() {
    const [logs, setLogs] = useState<string[]>([]);

    useEffect(() => {
        let currentIndex = 0;
        const interval = setInterval(() => {
            if (currentIndex < BOOT_SEQUENCE.length) {
                setLogs(prev => [...prev, BOOT_SEQUENCE[currentIndex]]);
                currentIndex++;
            } else {
                clearInterval(interval);
            }
        }, 400); // Add a line every 400ms

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 bg-[#F5F0E6] z-50 flex flex-col items-start justify-center p-8 font-mono">
            <div className="w-full max-w-md mx-auto">
                <div className="mb-6 border-b-2 border-[#1D1D1D] pb-2">
                    <h1 className="text-2xl font-black text-[#1D1D1D] tracking-tighter">SCRAP.OS</h1>
                    <p className="text-xs font-bold text-[#E76F51]">SYSTEM BOOT // V.1.0</p>
                </div>

                <div className="flex flex-col gap-2 font-bold text-sm text-[#1D1D1D] opacity-90">
                    {logs.map((log, i) => (
                        <div key={i} className="animate-fade-in">
                            <span className="mr-2 text-[#2A9D8F]">{">"}</span>
                            {log}
                        </div>
                    ))}
                    <div className="animate-pulse text-[#E76F51]">_</div>
                </div>
            </div>

            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(2px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fadeIn 0.1s ease-out forwards;
                }
            `}</style>
        </div>
    );
}
