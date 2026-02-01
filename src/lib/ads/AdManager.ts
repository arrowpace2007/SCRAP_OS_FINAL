import { GAME_CONFIG } from "../game/config";

declare global {
    interface Window {
        Adsgram?: {
            init: (params: { blockId: string; debug?: boolean }) => {
                show: () => Promise<void>;
            };
        };
        // Monetag fallback (if using a specific SDK)
        monetag?: any;
    }
}

export class AdManager {
    private static instance: AdManager;
    private blockId: string;
    private adsgramController: any = null;
    private isScriptLoaded: boolean = false;

    private constructor() {
        this.blockId = process.env.NEXT_PUBLIC_ADSGRAM_BLOCK_ID || "";
    }

    public static getInstance(): AdManager {
        if (!AdManager.instance) {
            AdManager.instance = new AdManager();
        }
        return AdManager.instance;
    }

    /**
     * Initialize the ad networks
     * Call this on app mount
     */
    public async init(): Promise<void> {
        if (!this.blockId) {
            console.error("Adsgram Block ID not found. Ads will not work.");
            if (process.env.NODE_ENV === "development") {
                alert("DEV WARNING: NEXT_PUBLIC_ADSGRAM_BLOCK_ID is missing!");
            }
            return;
        }

        // Load Adsgram script dynamically
        if (!document.getElementById("adsgram-script")) {
            const script = document.createElement("script");
            script.id = "adsgram-script";
            script.src = `https://adsgram.ai/js/adsgram.js?blockId=${this.blockId}`;
            script.async = true;
            script.onload = () => {
                console.log("Adsgram script loaded successfully");
                this.isScriptLoaded = true;
            };
            script.onerror = (e) => {
                console.error("Failed to load Adsgram script", e);
            };
            document.body.appendChild(script);
        } else {
            this.isScriptLoaded = true;
        }
    }

    /**
     * Show a rewarded video ad
     * Returns true if user watched the ad, false otherwise
     */
    public async showAd(): Promise<boolean> {
        try {
            if (!this.blockId) {
                console.warn("No Block ID provided for ads.");
                return false;
            }

            // 1. Try Adsgram (Primary)
            // Wait a moment if script check fails slightly (race condition)
            if (!window.Adsgram && !this.isScriptLoaded) {
                console.warn("Adsgram script not loaded yet.");
            }

            if (window.Adsgram) {
                if (!this.adsgramController) {
                    this.adsgramController = window.Adsgram.init({
                        blockId: this.blockId,
                        debug: process.env.NODE_ENV === "development",
                    });
                }

                await this.adsgramController.show();
                return true;
            } else {
                console.warn("Adsgram object not found in window. Fallback needed.");
            }
        } catch (error) {
            console.error("Adsgram error/skip:", error);
            // Fallback to Monetag would go here
            return this.showMonetagFallback();
        }

        return false;
    }

    private async showMonetagFallback(): Promise<boolean> {
        console.log("Attempting Monetag fallback...");
        // TODO: Implement Monetag interstitial or direct link
        // For MVP, we'll return false to indicate no ad available
        // unless falling back to direct link:
        // window.open(process.env.NEXT_PUBLIC_MONETAG_DIRECT_LINK, "_blank");
        return false;
    }
}
