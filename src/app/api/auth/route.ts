import { NextResponse } from "next/server";
import { validateTelegramInitData } from "@/lib/telegram/auth";
import { adminDb } from "@/lib/firebase/admin";
import { DEFAULT_USER_STATE, UserState } from "@/lib/game/config";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";

/**
 * POST /api/auth
 * Validates Telegram initData and creates/returns user state
 */
export async function POST(request: Request) {
    try {
        const { initData } = await request.json();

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
                { error: "Invalid Telegram authentication" },
                { status: 401 }
            );
        }

        const telegramId = validation.user.id.toString();
        const userRef = adminDb.collection("users").doc(telegramId);
        const userDoc = await userRef.get();

        let userState: UserState;

        if (!userDoc.exists) {
            // Create new user
            userState = {
                ...DEFAULT_USER_STATE,
                createdAt: Date.now(),
                lastUpdateTime: Date.now(),
            };
            await userRef.set(userState);
        } else {
            // Return existing user state
            userState = userDoc.data() as UserState;

            // Calculate offline progress
            const now = Date.now();
            const deltaSeconds = (now - userState.lastUpdateTime) / 1000;

            if (userState.isAwake && userState.wakeTimeRemaining > 0) {
                // Simulate mining while offline
                const config = await import("@/lib/game/config");
                const levelConfig = config.GAME_CONFIG.levels[userState.level];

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

                userState.lastUpdateTime = now;
                await userRef.update(userState);
            }
        }

        return NextResponse.json({
            success: true,
            user: {
                telegramId,
                firstName: validation.user.first_name,
                username: validation.user.username,
            },
            state: userState,
        });
    } catch (error) {
        console.error("Auth error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
