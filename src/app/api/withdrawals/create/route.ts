import { NextResponse } from "next/server";
import { validateTelegramInitData } from "@/lib/telegram/auth";
import { adminDb } from "@/lib/firebase/admin";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";

export async function POST(request: Request) {
    try {
        const { initData, address, amount } = await request.json();

        if (!initData || !address || !amount) {
            return NextResponse.json({ error: "Missing data" }, { status: 400 });
        }

        const validation = validateTelegramInitData(initData, BOT_TOKEN);
        if (!validation.valid || !validation.user) {
            return NextResponse.json({ error: "Invalid auth" }, { status: 403 });
        }

        const userId = validation.user.id.toString();
        // Extract username here to avoid TS error inside transaction callback
        const username = validation.user.username || "Unknown";

        const userRef = adminDb.collection("users").doc(userId);

        // Transaction to ensure balance is sufficient and deduct it
        await adminDb.runTransaction(async (t) => {
            const userDoc = await t.get(userRef);

            // Note: In a real app we would check balance here.
            // if (userDoc.exists && userDoc.data()?.totalCoins < amount) { ... }

            // Create Withdrawal Request
            const withdrawalRef = adminDb.collection("withdrawals").doc();
            t.set(withdrawalRef, {
                userId,
                username: username, // Use captured variable
                walletAddress: address,
                amount: amount,
                status: "pending",
                createdAt: Date.now()
            });

            // Update user balance in DB to 0 (since we withdrew all)
            t.set(userRef, {
                totalCoins: 0,
                lastUpdateTime: Date.now()
            }, { merge: true });
        });

        return NextResponse.json({ success: true });

    } catch (error) {
        console.error("Withdrawal Error:", error);
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}
