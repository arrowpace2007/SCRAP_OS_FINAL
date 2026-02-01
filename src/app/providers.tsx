"use client";

import { TonConnectUIProvider } from "@tonconnect/ui-react";
import { ReactNode, useEffect } from "react";

interface ProvidersProps {
    children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
    // The manifest URL must be publicly accessible
    const manifestUrl = typeof window !== 'undefined'
        ? `${window.location.origin}/tonconnect-manifest.json`
        : 'https://ton-miner.app/tonconnect-manifest.json';

    useEffect(() => {
        // Robust initialization for Telegram Mini App
        const initTelegram = () => {
            if (typeof window !== 'undefined' && (window as any).Telegram?.WebApp) {
                const tg = (window as any).Telegram.WebApp;
                tg.ready();
                tg.expand();
                console.log("Telegram WebApp initialized");
                return true;
            }
            return false;
        };

        // Try immediately
        if (!initTelegram()) {
            // If not ready, poll every 100ms for up to 10 seconds to waiting for script load
            const interval = setInterval(() => {
                if (initTelegram()) {
                    clearInterval(interval);
                }
            }, 100);

            // Safety timeout
            setTimeout(() => clearInterval(interval), 10000);
        }
    }, []);

    return (
        <TonConnectUIProvider manifestUrl={manifestUrl}>
            {children}
        </TonConnectUIProvider>
    );
}

