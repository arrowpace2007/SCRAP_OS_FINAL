"use client";

import { useState, useEffect } from "react";
import { BottomNav } from "@/components/BottomNav";
import { LabSection } from "@/components/sections/LabSection";
import { EarnSection } from "@/components/sections/EarnSection";
import { BoostSection } from "@/components/sections/BoostSection";
import { NetworkSection } from "@/components/sections/NetworkSection";
import { BankSection } from "@/components/sections/BankSection";
import { Toast } from "@/components/Toast";
import { LoadingScreen } from "@/components/LoadingScreen";
import { DebugConsole } from "@/components/DebugConsole";
import { DailyRewardModal } from "@/components/DailyRewardModal";
import { useRouter } from "next/navigation";
import { GameState, LEVEL_CONFIG, COMPONENT_COSTS, STREAK_REWARDS_30 } from "@/lib/gameConfig";

type TabType = "lab" | "earn" | "boost" | "network" | "bank";

const INITIAL_STATE: GameState = {
    totalCoins: 0,
    currentCoins: 0, // Starts empty
    level: 1,
    upgrades: {
        battery: 1,
        speed: 1,
        storage: 1,
    },
    wakeTimeRemaining: 90 * 60, // 90 minutes (1.5h)
    isAwake: true,
    lastUpdateTime: Date.now(),
    spinWheelLastUsed: 0,
    adSkipTickets: 0,
    // New state for monetization features
    streak: {
        currentDay: 0,
        lastClaimDate: '',
    },
    gasFeeEnergy: 0,
    referralCode: '',
    referralEarnings: 0,
    lastChestOpenTime: 0,
    dailyPopupShown: false,
};

export default function Home() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<TabType>("lab");
    const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
    const [adminTapCount, setAdminTapCount] = useState(0);

    // Secret Admin Access: Tap "Bank" 5 times
    const handleTabChange = (tab: TabType) => {
        if (tab === "bank" && activeTab === "bank") {
            const newCount = adminTapCount + 1;
            setAdminTapCount(newCount);
            if (newCount >= 5) {
                router.push("/admin");
            }
        } else {
            setAdminTapCount(0);
        }
        setActiveTab(tab);
    };

    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [showDailyModal, setShowDailyModal] = useState(false);
    const [telegramUserId, setTelegramUserId] = useState<string | null>(null);

    // Load state from local storage on mount
    useEffect(() => {
        // Initialize AdManager
        import("@/lib/ads/AdManager").then(({ AdManager }) => {
            AdManager.getInstance().init();
        });

        // Extract Telegram user data and process referrals
        const tg = (window as any).Telegram?.WebApp;
        if (tg?.initDataUnsafe?.user?.id) {
            const userId = tg.initDataUnsafe.user.id.toString();
            setTelegramUserId(userId);

            // Check for start_param (referral code)
            const startParam = tg.initDataUnsafe.start_param;
            if (startParam && startParam.startsWith("OP_")) {
                // Register referral (async, fire-and-forget)
                fetch("/api/referral/register", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        referrerCode: startParam,
                        newUserId: userId
                    })
                }).catch(console.error);
            }
        }

        const savedState = localStorage.getItem("ton-miner-state-v4"); // New key for new version
        if (savedState) {
            try {
                const parsed = JSON.parse(savedState);

                // Migrate old state if needed (missing upgrades object)
                if (!parsed.upgrades) {
                    parsed.upgrades = {
                        battery: parsed.level || 1,
                        speed: parsed.level || 1,
                        storage: parsed.level || 1
                    };
                }

                // Ensure adSkipTickets exists
                if (typeof parsed.adSkipTickets !== 'number') {
                    parsed.adSkipTickets = 0;
                }

                const now = Date.now();
                const deltaSeconds = (now - parsed.lastUpdateTime) / 1000;

                // Use specific levels for config
                const speedConfig = LEVEL_CONFIG[parsed.upgrades.speed] || LEVEL_CONFIG[1];
                const storageConfig = LEVEL_CONFIG[parsed.upgrades.storage] || LEVEL_CONFIG[1];

                let newState = { ...parsed, lastUpdateTime: now };

                // Sanity check: Clamp coins to capacity (fixes overflow from stale saves)
                if (newState.currentCoins > storageConfig.capacity) {
                    newState.currentCoins = storageConfig.capacity;
                }

                if (parsed.isAwake && parsed.wakeTimeRemaining > 0) {
                    // If was awake, consume wake time
                    const timeToSleep = Math.min(deltaSeconds, parsed.wakeTimeRemaining);
                    newState.wakeTimeRemaining = Math.max(0, parsed.wakeTimeRemaining - timeToSleep);

                    if (newState.wakeTimeRemaining <= 0) {
                        newState.isAwake = false;
                    }

                    // Generate coins for the time it was awake
                    if (newState.currentCoins < storageConfig.capacity) {
                        // Simple approximation for offline catchup (could be improved to precise split)
                        let multiplier = 1;
                        // If overdrive was active during most of this time
                        if (parsed.overdriveEndTime && parsed.overdriveEndTime > now - (timeToSleep * 1000)) {
                            multiplier = 2;
                        }
                        const coinsToAdd = speedConfig.coinRate * timeToSleep * multiplier;
                        newState.currentCoins = Math.min(storageConfig.capacity, newState.currentCoins + coinsToAdd);
                    }
                }

                setGameState(newState);
            } catch (e) {
                console.error("Failed to load save", e);
            }
        }

        // Artificial delay for aesthetic loading screen
        setTimeout(() => {
            setIsLoaded(true);
        }, 2000);
    }, []);

    // Save state loop
    useEffect(() => {
        if (!isLoaded) return;
        localStorage.setItem("ton-miner-state-v4", JSON.stringify(gameState));
    }, [gameState, isLoaded]);

    // Game Tick
    useEffect(() => {
        if (!isLoaded) return;
        const interval = setInterval(() => {
            setGameState((prev) => {
                const now = Date.now();
                const deltaSeconds = (now - prev.lastUpdateTime) / 1000;

                // Fetch independent configs
                const speedConfig = LEVEL_CONFIG[prev.upgrades.speed] || LEVEL_CONFIG[1];
                const storageConfig = LEVEL_CONFIG[prev.upgrades.storage] || LEVEL_CONFIG[1];

                let newState = { ...prev, lastUpdateTime: now };

                if (prev.isAwake && prev.wakeTimeRemaining > 0) {
                    newState.wakeTimeRemaining = Math.max(0, prev.wakeTimeRemaining - deltaSeconds);

                    // Generate coins using Speed Config
                    if (prev.currentCoins < storageConfig.capacity) {
                        // Check for Overdrive
                        let multiplier = 1;
                        if (prev.overdriveEndTime && prev.overdriveEndTime > now) {
                            multiplier = 2; // 2x Speed in Overdrive
                        }

                        const coinsToAdd = speedConfig.coinRate * deltaSeconds * multiplier;
                        newState.currentCoins = Math.min(storageConfig.capacity, prev.currentCoins + coinsToAdd);
                    }

                    if (newState.wakeTimeRemaining <= 0) {
                        newState.isAwake = false;
                    }
                }
                // Clean up expired overdrive
                if (newState.overdriveEndTime && newState.overdriveEndTime <= now) {
                    newState.overdriveEndTime = undefined;
                }

                return newState;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isLoaded]);

    const showToast = (msg: string) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(null), 3000);
    };

    // Helper for Aggressive Ads
    const playAdAndProceed = async (): Promise<boolean> => {
        // Check for Skip Tickets
        if (gameState.adSkipTickets > 0) {
            setGameState(prev => ({
                ...prev,
                adSkipTickets: prev.adSkipTickets - 1
            }));
            showToast("TICKET USED - AD SKIPPED");
            return true;
        }

        try {
            const { AdManager } = await import("@/lib/ads/AdManager");
            const watched = await AdManager.getInstance().showAd();

            if (watched) {
                // Server Verification
                const initData = (window as any).Telegram?.WebApp?.initData;
                if (initData) {
                    await fetch('/api/ad-complete', {
                        method: 'POST',
                        body: JSON.stringify({ initData, adProvider: 'adsgram' })
                    });
                }
                return true;
            } else {
                showToast("Ad not completed");
                return false;
            }
        } catch (error) {
            console.error("Ad failed", error);
            showToast("Ad failed to load");
            return false;
        }
    };

    const handleCollect = async (multiplier: number = 1) => {
        if (gameState.currentCoins <= 0) return;

        let finalMultiplier = multiplier;

        // If trying to claim double (or more), force ad check
        if (multiplier > 1) {
            const authorized = await playAdAndProceed();
            if (!authorized) return; // User cancelled or ad failed
        }

        setGameState((prev) => ({
            ...prev,
            totalCoins: prev.totalCoins + (prev.currentCoins * finalMultiplier),
            currentCoins: 0,
        }));

        const gained = gameState.currentCoins * finalMultiplier;
        showToast(`Extracted ${gained.toFixed(2)} PTS`);
    };

    const handleWakeUp = async (method: "ad" | "coins") => {
        if (method === "coins") {
            // Updated Cost Logic: 10 PTS * User Level
            const rechargeCost = 10 * gameState.level;

            if (gameState.totalCoins >= rechargeCost) { // Check Total Balance, not storage
                setGameState((prev) => {
                    const batteryLevel = prev.upgrades.battery;
                    const batteryConfig = LEVEL_CONFIG[batteryLevel];
                    return {
                        ...prev,
                        totalCoins: prev.totalCoins - rechargeCost, // Deduct from wallet
                        isAwake: true,
                        wakeTimeRemaining: batteryConfig.wakeTime,
                        lastUpdateTime: Date.now(),
                    };
                });
                showToast(`Recharged for ${rechargeCost} PTS`);
            } else {
                showToast("Not enough PTS!");
            }
        } else {
            // Ad Check update
            const authorized = await playAdAndProceed();
            if (authorized) {
                setGameState((prev) => {
                    const batteryLevel = prev.upgrades.battery;
                    const batteryConfig = LEVEL_CONFIG[batteryLevel];
                    return {
                        ...prev,
                        isAwake: true,
                        wakeTimeRemaining: batteryConfig.wakeTime,
                        lastUpdateTime: Date.now(),
                    };
                });
                showToast("System Recharged!");
            }
        }
    };

    const handleUpgradeComponent = (component: 'battery' | 'speed' | 'storage') => {
        const currentLevel = gameState.upgrades[component];
        const nextCost = COMPONENT_COSTS[currentLevel];

        if (!nextCost) {
            showToast("Max Level Reached");
            return;
        }

        if (gameState.totalCoins < nextCost) {
            showToast("Insufficient Liquidity");
            return;
        }

        setGameState((prev) => {
            const newUpgrades = {
                ...prev.upgrades,
                [component]: prev.upgrades[component] + 1
            };

            // Calculate new Main Level (min of all 3)
            const newMainLevel = Math.min(
                newUpgrades.battery,
                newUpgrades.speed,
                newUpgrades.storage
            );

            return {
                ...prev,
                totalCoins: prev.totalCoins - nextCost,
                upgrades: newUpgrades,
                level: newMainLevel
            };
        });
        showToast(`Upgraded ${component.toUpperCase()}`);
    };

    const handleSpin = (reward: { type: "coins" | "wakeup" | "ticket"; amount?: number }) => {
        setGameState((prev) => {
            let newState = { ...prev, spinWheelLastUsed: Date.now() };

            if (reward.type === "coins" && reward.amount) {
                newState.totalCoins += reward.amount;
                showToast(`Probability Result: ${reward.amount} PTS`);
            } else if (reward.type === "wakeup") {
                const batteryLevel = prev.upgrades.battery;
                const config = LEVEL_CONFIG[batteryLevel];
                newState.wakeTimeRemaining = config.wakeTime;
                newState.isAwake = true;
                showToast("System Reset Won!");
            } else if (reward.type === "ticket") {
                newState.adSkipTickets = (newState.adSkipTickets || 0) + 1;
                showToast("AD SKIP TICKET OBTAINED!");
            }

            return newState;
        });
    };

    const handleWithdraw = async (address: string, amount: number) => {
        try {
            const initData = (window as any).Telegram?.WebApp?.initData;
            if (!initData) {
                if (process.env.NODE_ENV !== 'development') {
                    showToast("Open in Telegram to withdraw");
                    return;
                }
            }

            const res = await fetch("/api/withdrawals/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-Telegram-Init-Data": initData || "dev-mode",
                },
                body: JSON.stringify({
                    walletAddress: address,
                    amount: amount,
                }),
            });

            if (!res.ok) {
                showToast("Network Error - Try Again");
            } else {
                // Reset gas fee after successful withdrawal request
                setGameState(prev => ({ ...prev, gasFeeEnergy: 0 }));
                showToast("Withdrawal Request Sent!");
            }
        } catch (e) {
            console.error(e);
            showToast("Error processing request");
        }
    };

    // ===== NEW HANDLERS FOR MONETIZATION =====

    // Check for daily popup on load
    useEffect(() => {
        if (!isLoaded) return;
        const today = new Date().toISOString().split('T')[0];
        const streak = gameState.streak || { currentDay: 0, lastClaimDate: '' };

        // Show popup if reward not claimed today
        if (streak.lastClaimDate !== today) {
            // Small delay for smooth transition after loading screen
            setTimeout(() => setShowDailyModal(true), 500);
        }
    }, [isLoaded]);

    // Streak Claim Handler (30-day with multiplier support)
    const handleClaimStreak = (multiplier: number = 1) => {
        const today = new Date().toISOString().split('T')[0];
        const currentStreak = gameState.streak || { currentDay: 0, lastClaimDate: '' };

        if (currentStreak.lastClaimDate === today) {
            showToast("STREAK ALREADY CLAIMED TODAY");
            return;
        }

        setGameState(prev => {
            const prevStreak = prev.streak || { currentDay: 0, lastClaimDate: '' };

            // Check if streak continues or resets
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];

            let newDay = 1;
            if (prevStreak.lastClaimDate === yesterdayStr) {
                // Continue streak (up to 30)
                newDay = Math.min(30, prevStreak.currentDay + 1);
            }

            // Get reward for this day (0-indexed)
            const baseReward = STREAK_REWARDS_30[Math.min(newDay - 1, 29)];
            const finalReward = Math.floor(baseReward * multiplier);

            if (multiplier > 1) {
                showToast(`DAY ${newDay} BONUS: +${finalReward} PTS (${multiplier}x)`);
            } else {
                showToast(`DAY ${newDay} STREAK: +${finalReward} PTS`);
            }

            return {
                ...prev,
                totalCoins: prev.totalCoins + finalReward,
                streak: {
                    currentDay: newDay,
                    lastClaimDate: today,
                },
                dailyPopupShown: true,
            };
        });

        setShowDailyModal(false);
    };

    // Daily Chest Handler (Opens SmartLink)
    const handleOpenChest = async () => {
        const CHEST_COOLDOWN = 24 * 60 * 60 * 1000;
        const timeSinceLastChest = Date.now() - (gameState.lastChestOpenTime || 0);

        if (timeSinceLastChest < CHEST_COOLDOWN) {
            showToast("CHEST ON COOLDOWN");
            return;
        }

        // Open Monetag SmartLink (Direct Link)
        // In production, use actual Monetag SmartLink URL
        const smartLinkUrl = "https://monetag.com"; // Replace with actual SmartLink
        window.open(smartLinkUrl, '_blank');

        // Grant reward after opening
        setGameState(prev => ({
            ...prev,
            totalCoins: prev.totalCoins + 50,
            lastChestOpenTime: Date.now(),
        }));
        showToast("SECRET CHEST OPENED: +50 PTS");
    };

    // Gas Fee Generator Handler
    const handleGenerateGasFee = async (): Promise<boolean> => {
        if ((gameState.gasFeeEnergy || 0) >= 3) {
            showToast("GAS ENERGY ALREADY FULL");
            return false;
        }

        const watched = await playAdAndProceed();
        if (watched) {
            setGameState(prev => ({
                ...prev,
                gasFeeEnergy: (prev.gasFeeEnergy || 0) + 1,
            }));
            showToast(`GAS ENERGY: ${(gameState.gasFeeEnergy || 0) + 1}/3`);
            return true;
        }
        return false;
    };

    // Referral Share Handler
    const handleReferralShare = () => {
        // Use Telegram user ID for referral code, fallback to gameState
        const referralCode = telegramUserId ? `OP_${telegramUserId}` : (gameState.referralCode || 'OP_GUEST');

        // TODO: Replace 'ScrapOSBot' with your actual bot username
        const BOT_USERNAME = 'ScrapOSBot';
        const inviteLink = `https://t.me/share/url?url=https://t.me/${BOT_USERNAME}/app?startapp=${referralCode}&text=Join%20SCRAP.OS%20and%20earn%20rewards!`;

        if (typeof window !== 'undefined' && (window as any).Telegram?.WebApp) {
            (window as any).Telegram.WebApp.openTelegramLink(inviteLink);
        } else {
            window.open(inviteLink, '_blank');
        }
    };

    if (!isLoaded) return <LoadingScreen />;

    // Construct composite config for display
    const compositeConfig = {
        coinRate: LEVEL_CONFIG[gameState.upgrades.speed].coinRate,
        capacity: LEVEL_CONFIG[gameState.upgrades.storage].capacity,
        wakeTime: LEVEL_CONFIG[gameState.upgrades.battery].wakeTime
    };

    return (
        <main className="app-container">
            <div className="main-content">
                {activeTab === "lab" && (
                    <LabSection
                        gameState={gameState}
                        levelConfig={compositeConfig}
                        onCollect={handleCollect}
                        onWakeUp={handleWakeUp}
                        onOverdrive={async () => {
                            const authorized = await playAdAndProceed();
                            if (authorized) {
                                setGameState(prev => ({
                                    ...prev,
                                    overdriveEndTime: Date.now() + (60 * 60 * 1000), // 1 Hour
                                    lastUpdateTime: Date.now()
                                }));
                                showToast("OVERDRIVE ACTIVATED! 2X SPEED");
                                return true;
                            }
                            return false;
                        }}
                    />
                )}
                {activeTab === "earn" && (
                    <EarnSection
                        gameState={gameState}
                        onSpin={handleSpin}
                        onBeforeSpin={playAdAndProceed}
                        onClaimStreak={handleClaimStreak}
                        onOpenChest={handleOpenChest}
                    />
                )}
                {activeTab === "boost" && (
                    <BoostSection
                        gameState={gameState}
                        onUpgrade={handleUpgradeComponent}
                    />
                )}
                {activeTab === "network" && (
                    <NetworkSection
                        gameState={gameState}
                        telegramUserId={telegramUserId}
                        onShare={handleReferralShare}
                    />
                )}
                {activeTab === "bank" && (
                    <BankSection
                        gameState={gameState}
                        tonPrice={5.50} // Mock price
                        onWithdraw={handleWithdraw}
                        onGenerateGasFee={handleGenerateGasFee}
                    />
                )}
            </div>

            <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
            {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}

            {/* Daily Reward Popup */}
            <DailyRewardModal
                isOpen={showDailyModal}
                currentStreakDay={gameState.streak?.currentDay || 0}
                onClaim={handleClaimStreak}
                onClose={() => setShowDailyModal(false)}
                playAd={playAdAndProceed}
            />
        </main>
    );
}
