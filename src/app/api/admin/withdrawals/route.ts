import { NextResponse } from "next/server";
import { validateTelegramInitData } from "@/lib/telegram/auth";
import { adminDb } from "@/lib/firebase/admin";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";
const ADMIN_IDS = (process.env.ADMIN_TELEGRAM_IDS || "").split(",").map(id => id.trim());

export async function GET(request: Request) {
    try {
        const initData = request.headers.get("X-Telegram-Init-Data");
        if (!initData) return NextResponse.json({ error: "Missing initData" }, { status: 401 });

        const validation = validateTelegramInitData(initData, BOT_TOKEN);
        if (!validation.valid || !validation.user) return NextResponse.json({ error: "Invalid auth" }, { status: 403 });

        const userId = validation.user.id.toString();
        if (!ADMIN_IDS.includes(userId)) {
            return NextResponse.json({ error: "Access Denied" }, { status: 403 });
        }

        const snapshot = await adminDb.collection("withdrawals")
            .orderBy("createdAt", "desc")
            .limit(50)
            .get();

        const withdrawals = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        return NextResponse.json({ withdrawals });

    } catch (error) {
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}
