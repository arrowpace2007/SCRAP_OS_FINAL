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
        // Signal to Telegram that the Mini App is ready
        if (typeof window !== 'undefined' && (window as any).Telegram?.WebApp) {
            const tg = (window as any).Telegram.WebApp;
            tg.ready();
            tg.expand();
        }
    }, []);

    return (
        <TonConnectUIProvider manifestUrl={manifestUrl}>
            {children}
        </TonConnectUIProvider>
    );
}

