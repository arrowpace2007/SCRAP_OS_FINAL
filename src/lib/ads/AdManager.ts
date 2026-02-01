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
        addLog("AdManager: Init called (Script handled by AdScript)");
    }

    /**
     * Show a rewarded video ad
     * Returns true if user watched the ad, false otherwise
     */
    public async showAd(): Promise<boolean> {
        addLog("AdManager: showAd() requested");

        try {
            if (!this.blockId) {
                addLog("ERR: Missing Block ID");
                return false;
            }

            // Poll for Adsgram existence (in case script is still loading)
            // Retry 20 times (10 seconds)
            let attempts = 0;
            while (!window.Adsgram && attempts < 20) {
                if (attempts % 4 === 0) addLog(`AdManager: Waiting for script... (${attempts + 1}/20)`);
                await new Promise(resolve => setTimeout(resolve, 500));
                attempts++;
            }

            if (window.Adsgram) {
                addLog("AdManager: window.Adsgram found");
                if (!this.adsgramController) {
                    addLog("AdManager: Init Controller (Debug: True)");
                    this.adsgramController = window.Adsgram.init({
                        blockId: this.blockId,
                        debug: true,
                    });
                }

                addLog("AdManager: Showing Ad...");
                await this.adsgramController.show();
                addLog("AdManager: Ad Success!");
                return true;
            } else {
                addLog("ERR: Adsgram script timeout - not found");
                // TODO: Monitor this error - it means the script is blocked or network failed
            }
        } catch (error: any) {
            addLog(`AdManager Err: ${error?.message || error}`);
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
