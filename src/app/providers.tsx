"use client";

import { TonConnectUIProvider } from "@tonconnect/ui-react";
import { ReactNode } from "react";

interface ProvidersProps {
    children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
    // The manifest URL must be publicly accessible
    // For local development, you can use a placeholder or hosted manifest
    const manifestUrl = typeof window !== 'undefined'
        ? `${window.location.origin}/tonconnect-manifest.json`
        : 'https://ton-miner.app/tonconnect-manifest.json';

    return (
        <TonConnectUIProvider manifestUrl={manifestUrl}>
            {children}
        </TonConnectUIProvider>
    );
}
