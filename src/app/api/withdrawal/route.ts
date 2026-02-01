import { NextResponse } from "next/server";
import { validateTelegramInitData } from "@/lib/telegram/auth";
import { adminDb } from "@/lib/firebase/admin";
import { GAME_CONFIG, UserState } from "@/lib/game/config";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";

/**
 * POST /api/withdrawal
 * Creates a withdrawal request for manual approval
 */
export async function POST(request: Request) {
    try {
        const { initData, amount, walletAddress } = await request.json();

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

        const userState = userDoc.data() as UserState;

        // Validate withdrawal amount
        if (!amount || amount < GAME_CONFIG.withdrawal.minAmount) {
            return NextResponse.json(
                { error: `Minimum withdrawal is ${GAME_CONFIG.withdrawal.minAmount} PTS` },
                { status: 400 }
            );
        }

        if (amount > userState.totalCoins) {
            return NextResponse.json(
                { error: "Insufficient balance" },
                { status: 400 }
            );
        }

        if (!walletAddress) {
            return NextResponse.json(
                { error: "Wallet address required" },
                { status: 400 }
            );
        }

        // Calculate USD value
        const usdValue = amount * GAME_CONFIG.withdrawal.ptsToUsd;

        // Create withdrawal request
        const withdrawalRef = adminDb.collection("withdrawals").doc();
        await withdrawalRef.set({
            id: withdrawalRef.id,
            telegramId,
            username: validation.user.username || "",
            firstName: validation.user.first_name,
            amount,
            usdValue,
            walletAddress,
            status: "pending",
            createdAt: Date.now(),
            processedAt: null,
            adsWatched: userState.adsWatched,
        });

        // Deduct from user balance (pending state)
        await userRef.update({
            totalCoins: userState.totalCoins - amount,
        });

        return NextResponse.json({
            success: true,
            message: `Withdrawal request submitted. Processing time: ${GAME_CONFIG.withdrawal.processingTime}`,
            withdrawal: {
                id: withdrawalRef.id,
                amount,
                usdValue,
                status: "pending",
            },
        });
    } catch (error) {
        console.error("Withdrawal error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}

/**
 * GET /api/withdrawal
 * Get user's withdrawal history
 */
export async function GET(request: Request) {
    try {
        const url = new URL(request.url);
        const initData = url.searchParams.get("initData");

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

        // Get withdrawal history
        const withdrawalsSnapshot = await adminDb
            .collection("withdrawals")
            .where("telegramId", "==", telegramId)
            .orderBy("createdAt", "desc")
            .limit(10)
            .get();

        const withdrawals = withdrawalsSnapshot.docs.map((doc) => doc.data());

        return NextResponse.json({
            success: true,
            withdrawals,
        });
    } catch (error) {
        console.error("Get withdrawals error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
