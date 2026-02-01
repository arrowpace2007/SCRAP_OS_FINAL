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
        addLog("AdManager: Init called");
        if (!this.blockId) {
            addLog("ERR: No Block ID");
            return;
        }

        if (!document.getElementById("adsgram-script")) {
            addLog(`AdManager: Loading script for ${this.blockId}`);
            const script = document.createElement("script");
            script.id = "adsgram-script";
            script.src = `https://adsgram.ai/js/adsgram.js?blockId=${this.blockId}`;
            script.async = true;
            script.onload = () => {
                addLog("AdManager: Script Loaded");
                this.isScriptLoaded = true;
            };
            script.onerror = (e) => {
                addLog(`AdManager: Script Failed ${e}`);
            };
            document.body.appendChild(script);
        } else {
            addLog("AdManager: Script already exists");
            this.isScriptLoaded = true;
        }
    }

    public async showAd(): Promise<boolean> {
        addLog("AdManager: showAd() requested");

        try {
            if (!this.blockId) {
                addLog("ERR: Missing Block ID");
                return false;
            }

            if (!window.Adsgram && !this.isScriptLoaded) {
                addLog("ERR: Script not loaded yet");
                return false;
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
                addLog("ERR: window.Adsgram missing despite script load");
            }
        } catch (error: any) {
            addLog(`AdManager Err: ${error?.message || error}`);
            console.error("Adsgram error/skip:", error);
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
