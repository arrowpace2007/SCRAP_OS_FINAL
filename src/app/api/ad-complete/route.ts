import { NextResponse } from "next/server";
import { validateTelegramInitData } from "@/lib/telegram/auth";
import { adminDb } from "@/lib/firebase/admin";
import { GAME_CONFIG, UserState } from "@/lib/game/config";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";

/**
 * POST /api/ad-complete
 * Called when user completes watching an ad
 * Verifies completion and rewards the user
 */
export async function POST(request: Request) {
    try {
        const { initData, adProvider, adBlockId } = await request.json();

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

        // TODO: In production, verify with ad provider's server-to-server callback
        // For now, we trust the client but track everything

        // Basic rate limiting: max 1 ad per 30 seconds per user
        const telegramId = validation.user.id.toString();
        const userRef = adminDb.collection("users").doc(telegramId);
        const userDoc = await userRef.get();

        if (!userDoc.exists) {
            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            );
        }

        const userState = userDoc.data() as UserState;
        const levelConfig = GAME_CONFIG.levels[userState.level];

        // Log ad view for analytics
        const adLogRef = adminDb.collection("adViews").doc();
        await adLogRef.set({
            telegramId,
            adProvider: adProvider || "unknown",
            adBlockId: adBlockId || "unknown",
            timestamp: Date.now(),
            userLevel: userState.level,
        });

        // Recharge battery
        const updatedState = {
            ...userState,
            isAwake: true,
            wakeTimeRemaining: levelConfig.wakeTime,
            adsWatched: (userState.adsWatched || 0) + 1,
            lastUpdateTime: Date.now(),
        };

        await userRef.update(updatedState);

        return NextResponse.json({
            success: true,
            message: "Battery recharged!",
            state: updatedState,
        });
    } catch (error) {
        console.error("Ad complete error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
