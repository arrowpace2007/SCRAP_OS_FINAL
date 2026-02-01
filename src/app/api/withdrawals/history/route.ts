import { NextResponse } from "next/server";
import { validateTelegramInitData } from "@/lib/telegram/auth";
import { adminDb } from "@/lib/firebase/admin";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";

export async function GET(request: Request) {
    try {
        const initData = request.headers.get("X-Telegram-Init-Data");
        if (!initData) return NextResponse.json({ error: "Missing initData" }, { status: 401 });

        const validation = validateTelegramInitData(initData, BOT_TOKEN);
        if (!validation.valid || !validation.user) return NextResponse.json({ error: "Invalid auth" }, { status: 403 });

        const userId = validation.user.id.toString();

        const snapshot = await adminDb.collection("withdrawals")
            .where("userId", "==", userId)
            .orderBy("createdAt", "desc")
            .limit(20)
            .get();

        const history = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        return NextResponse.json({ history });

    } catch (error) {
        console.error("History Error:", error);
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}
