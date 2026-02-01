"use client";

import Script from "next/script";
import { addLog } from "./DebugConsole";

export function AdScript() {
    const blockId = process.env.NEXT_PUBLIC_ADSGRAM_BLOCK_ID;

    if (!blockId) {
        return null;
    }

    const scriptUrl = `https://adsgram.ai/js/adsgram.js?blockId=${blockId}`;

    // Diagnostic fetch
    if (typeof window !== 'undefined') {
        const checkConnectivity = async () => {
            try {
                addLog(`AdScript: Diagnostic Fetch -> ${scriptUrl}`);
                const res = await fetch(scriptUrl, { method: 'HEAD' });
                addLog(`AdScript: Fetch Status: ${res.status}`);
            } catch (e: any) {
                addLog(`AdScript: Fetch FAILED: ${e.message || e}`);
                addLog("HINT: AdBlocker or CSP issue.");
            }
        };
        // Run once
        if (!(window as any)._ad_diag_run) {
            (window as any)._ad_diag_run = true;
            checkConnectivity();
        }
    }

    addLog(`AdScript: Loading from ${scriptUrl}`);

    return (
        <Script
            id="adsgram-script"
            src={scriptUrl}
            strategy="afterInteractive"
            onLoad={() => {
                addLog("AdScript: Loaded via next/script");
            }}
            onError={(e) => {
                addLog(`AdScript: Failed to load ${e}`);
            }}
        />
    );
}
