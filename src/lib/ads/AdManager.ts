import { GAME_CONFIG } from "../game/config";
import { addLog } from "../../components/DebugConsole";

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
            // alert("Debug: Attempting showAd"); // Visible debug

            if (!this.blockId) {
                alert("Error: No Block ID");
                return false;
            }

            // 1. Try Adsgram (Primary)
            if (!window.Adsgram && !this.isScriptLoaded) {
                alert("Error: Adsgram script not loaded");
                return false;
            }

            if (window.Adsgram) {
                if (!this.adsgramController) {
                    // alert("Initializing Adsgram Controller");
                    this.adsgramController = window.Adsgram.init({
                        blockId: this.blockId,
                        debug: true, // Force debug to see test ads while in moderation
                    });
                }

                // alert("Calling adsgram.show()");
                await this.adsgramController.show();
                // alert("Ad completed successfully");
                return true;
            } else {
                alert("Error: window.Adsgram not found");
            }
        } catch (error: any) {
            // Use specific alert for user feedback
            // alert(`Ad Error: ${error?.message || JSON.stringify(error)}`);
            console.error("Adsgram error/skip:", error);

            // Fallback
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
