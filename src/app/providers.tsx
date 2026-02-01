"use client";

import { TonConnectUIProvider } from "@tonconnect/ui-react";
import { ReactNode, useEffect, useState } from "react";

interface ProvidersProps {
    children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Don't wrap with TonConnect until client-side to avoid hydration issues
    if (!mounted) {
        return <>{children}</>;
    }

    // The manifest URL must be publicly accessible
    const manifestUrl = `${window.location.origin}/tonconnect-manifest.json`;

    try {
        return (
            <TonConnectUIProvider manifestUrl={manifestUrl}>
                {children}
            </TonConnectUIProvider>
        );
    } catch (error) {
        console.error("TonConnect initialization error:", error);
        return <>{children}</>;
    }
}

