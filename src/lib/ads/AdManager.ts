import { addLog } from "../../components/DebugConsole";

// Monetag SDK import (will be dynamically imported for SSR safety)
let createAdHandler: any = null;

declare global {
    interface Window {
        Adsgram?: {
            init: (params: { blockId: string; debug?: boolean }) => {
                show: () => Promise<void>;
            };
        };
    }
}

export class AdManager {
    private static instance: AdManager;

    // Monetag config
    private monetagZoneId: string;
    private monetagHandler: (() => Promise<void>) | null = null;

    // Adsgram fallback config
    private adsgramBlockId: string;
    private adsgramController: any = null;

    private constructor() {
        this.monetagZoneId = process.env.NEXT_PUBLIC_MONETAG_ZONE_ID || "";
        this.adsgramBlockId = process.env.NEXT_PUBLIC_ADSGRAM_BLOCK_ID || "";
    }

    public static getInstance(): AdManager {
        if (!AdManager.instance) {
            AdManager.instance = new AdManager();
        }
        return AdManager.instance;
    }

    /**
     * Initialize ad networks
     * Call this on app mount
     */
    public async init(): Promise<void> {
        addLog("AdManager: Initializing...");

        // SSR safety check
        if (typeof window === "undefined") {
            addLog("AdManager: Skipping - server-side");
            return;
        }

        // Initialize Monetag SDK (primary) - defer actual handler creation
        if (this.monetagZoneId) {
            addLog(`AdManager: Monetag Zone ID configured: ${this.monetagZoneId}`);
            // Don't create handler here - do it lazily in showAd to avoid blocking
        } else {
            addLog("AdManager: No Monetag Zone ID configured");
        }
    }

    /**
     * Lazy initialization of Monetag handler
     * NOTE: Monetag SDK loads from ushoaglosee.com which may be blocked
     */
    private async initMonetag(): Promise<boolean> {
        if (this.monetagHandler) return true;
        if (!this.monetagZoneId) return false;

        try {
            addLog("AdManager: Loading Monetag SDK...");

            // Timeout to prevent blocking if domain is unreachable
            const timeoutPromise = new Promise<null>((_, reject) =>
                setTimeout(() => reject(new Error("Monetag load timeout")), 5000)
            );

            const loadPromise = (async () => {
                const createAdHandler = (await import("monetag-tg-sdk")).default;
                const zoneIdNum = parseInt(this.monetagZoneId, 10);
                if (!isNaN(zoneIdNum)) {
                    this.monetagHandler = createAdHandler(zoneIdNum);
                    addLog("AdManager: Monetag handler created ✓");
                    return true;
                }
                return false;
            })();

            const result = await Promise.race([loadPromise, timeoutPromise]);
            return result === true;
        } catch (e: any) {
            addLog(`AdManager: Monetag init failed (will use fallback): ${e?.message || e}`);
        }
        return false;
    }

    /**
     * Show a rewarded ad
     * Returns true if user watched the ad, false otherwise
     */
    public async showAd(): Promise<boolean> {
        addLog("AdManager: showAd() requested");

        // Try Monetag first (primary for Telegram Mini Apps)
        // Lazy init the handler if needed
        if (this.monetagZoneId && !this.monetagHandler) {
            await this.initMonetag();
        }

        if (this.monetagHandler) {
            try {
                addLog("AdManager: Showing Monetag ad...");
                await this.monetagHandler();
                addLog("AdManager: Monetag ad completed ✓");
                return true;
            } catch (error: any) {
                addLog(`AdManager: Monetag error: ${error?.message || error}`);
                // Fall through to Adsgram fallback
            }
        }

        // Fallback to Adsgram (for non-Telegram or Monetag failure)
        return this.showAdsgramFallback();
    }

    /**
     * Adsgram fallback for when Monetag fails or user is outside Telegram
     */
    private async showAdsgramFallback(): Promise<boolean> {
        addLog("AdManager: Trying Adsgram fallback...");

        if (!this.adsgramBlockId) {
            addLog("AdManager: No Adsgram Block ID configured");
            return false;
        }

        try {
            // Wait for Adsgram script to load
            let attempts = 0;
            while (!window.Adsgram && attempts < 20) {
                await new Promise(resolve => setTimeout(resolve, 500));
                attempts++;
            }

            if (window.Adsgram) {
                if (!this.adsgramController) {
                    this.adsgramController = window.Adsgram.init({
                        blockId: this.adsgramBlockId,
                    });
                }

                addLog("AdManager: Showing Adsgram ad...");
                await this.adsgramController.show();
                addLog("AdManager: Adsgram ad completed ✓");
                return true;
            }
        } catch (error: any) {
            addLog(`AdManager: Adsgram error: ${error?.message || error}`);
        }

        addLog("AdManager: All ad sources failed");
        return false;
    }
}

