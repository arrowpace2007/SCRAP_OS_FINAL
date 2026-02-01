import { NextResponse } from "next/server";
import { validateTelegramInitData } from "@/lib/telegram/auth";
import { adminDb } from "@/lib/firebase/admin";
import { GAME_CONFIG, UserState } from "@/lib/game/config";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";

/**
 * POST /api/state
 * Updates user game state (tick)
 * All calculations are verified server-side
 */
export async function POST(request: Request) {
    try {
        const { initData, action, payload } = await request.json();

        if (!initData) {
            return NextResponse.json(
                { error: "Missing initData" },
                { status: 400 }
            );
        }

        // Validate Telegram signature
        const validation = validateTelegramInitData(initData, BOT_TOKEN);
        if (!validation.valid || !validation.user) {
            return NextResponse.json(
                { error: "Invalid authentication" },
                { status: 401 }
            );
        }

        const telegramId = validation.user.id.toString();
        const userRef = adminDb.collection("users").doc(telegramId);
        const userDoc = await userRef.get();

        if (!userDoc.exists) {
            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            );
        }

        let userState = userDoc.data() as UserState;
        const levelConfig = GAME_CONFIG.levels[userState.level];
        const now = Date.now();

        // Process action
        switch (action) {
            case "tick":
                // Calculate time-based updates
                const deltaSeconds = (now - userState.lastUpdateTime) / 1000;

                if (userState.isAwake && userState.wakeTimeRemaining > 0) {
                    const timeActive = Math.min(deltaSeconds, userState.wakeTimeRemaining);
                    userState.wakeTimeRemaining = Math.max(0, userState.wakeTimeRemaining - timeActive);

                    if (userState.currentCoins < levelConfig.capacity) {
                        const coinsEarned = levelConfig.coinRate * timeActive;
                        userState.currentCoins = Math.min(
                            levelConfig.capacity,
                            userState.currentCoins + coinsEarned
                        );
                    }

                    if (userState.wakeTimeRemaining <= 0) {
                        userState.isAwake = false;
                    }
                }
                userState.lastUpdateTime = now;
                break;

            case "collect":
                // Transfer currentCoins to totalCoins
                if (userState.currentCoins > 0) {
                    userState.totalCoins += userState.currentCoins;
                    userState.currentCoins = 0;
                }
                break;

            case "recharge":
                // Recharge via ad (marked separately) or coins
                const method = payload?.method;

                if (method === "coins") {
                    const cost = userState.currentCoins / 3;
                    if (userState.currentCoins >= cost) {
                        userState.currentCoins -= cost;
                        userState.isAwake = true;
                        userState.wakeTimeRemaining = levelConfig.wakeTime;
                    }
                }
                // Ad recharge is handled by /api/ad-complete
                break;

            case "upgrade":
                const upgradeCost = GAME_CONFIG.upgradeCosts[userState.level];
                if (upgradeCost && userState.totalCoins >= upgradeCost && userState.level < 5) {
                    userState.totalCoins -= upgradeCost;
                    userState.level += 1;
                }
                break;

            case "spin":
                // Verify cooldown
                const cooldownRemaining = GAME_CONFIG.spinCooldown -
                    (now - userState.spinWheelLastUsed) / 1000;

                if (cooldownRemaining <= 0) {
                    userState.spinWheelLastUsed = now;

                    // Server decides reward (prevents manipulation)
                    const rewards = [0.5, 1, 2, 3, 5, 10, 20, "wakeup"];
                    const rewardIndex = Math.floor(Math.random() * rewards.length);
                    const reward = rewards[rewardIndex];

                    if (reward === "wakeup") {
                        userState.isAwake = true;
                        userState.wakeTimeRemaining = levelConfig.wakeTime;
                    } else {
                        userState.totalCoins += reward as number;
                    }

                    await userRef.update(userState);

                    return NextResponse.json({
                        success: true,
                        state: userState,
                        spinResult: reward,
                    });
                }
                break;

            default:
                return NextResponse.json(
                    { error: "Unknown action" },
                    { status: 400 }
                );
        }

        // Save updated state
        await userRef.update(userState);

        return NextResponse.json({
            success: true,
            state: userState,
        });
    } catch (error) {
        console.error("State update error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
