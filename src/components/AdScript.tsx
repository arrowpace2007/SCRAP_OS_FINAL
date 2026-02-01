"use client";

import Script from "next/script";
import { addLog } from "./DebugConsole";

export function AdScript() {
    const blockId = process.env.NEXT_PUBLIC_ADSGRAM_BLOCK_ID;

    if (!blockId) {
        return null;
    }

    return (
        <Script
            id="adsgram-script"
            src={`https://adsgram.ai/js/adsgram.js?blockId=${blockId}`}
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
