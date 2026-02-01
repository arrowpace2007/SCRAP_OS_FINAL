import { NextResponse } from "next/server";
import { validateTelegramInitData } from "@/lib/telegram/auth";
import { adminDb } from "@/lib/firebase/admin";
import { FieldValue } from "firebase-admin/firestore";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";

export async function POST(request: Request) {
    try {
        const { initData, walletAddress, amount } = await request.json();

        if (!initData || !walletAddress || !amount) {
            return NextResponse.json({ error: "Missing data" }, { status: 400 });
        }

        const validation = validateTelegramInitData(initData, BOT_TOKEN);
        if (!validation.valid || !validation.user) {
            return NextResponse.json({ error: "Invalid auth" }, { status: 403 });
        }

        const userId = validation.user.id.toString();
        const userRef = adminDb.collection("users").doc(userId);

        // Transaction to ensure balance integrity
        try {
            await adminDb.runTransaction(async (t) => {
                const doc = await t.get(userRef);
                if (!doc.exists) throw "User not found";

                const userData = doc.data();
                if ((userData?.totalCoins || 0) < amount) {
                    throw "Insufficient balance";
                }

                // Deduct coins
                t.update(userRef, {
                    totalCoins: FieldValue.increment(-amount),
                    lastUpdateTime: Date.now()
                });

                // Create withdrawal request
                const withdrawRef = adminDb.collection("withdrawals").doc();
                t.set(withdrawRef, {
                    userId,
                    username: validation.user!.username || "Unknown",
                    walletAddress,
                    amount,
                    status: "pending", // pending, approved, rejected
                    createdAt: Date.now()
                });
            });
        } catch (txError) {
            return NextResponse.json({ error: `${txError}` }, { status: 400 });
        }

        return NextResponse.json({ success: true });

    } catch (error) {
        console.error("Withdraw Error:", error);
        return NextResponse.json({ error: "Processing failed" }, { status: 500 });
    }
}
