import { NextResponse } from "next/server";
import { validateTelegramInitData } from "@/lib/telegram/auth";
import { adminDb } from "@/lib/firebase/admin";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";
const ADMIN_IDS = (process.env.ADMIN_TELEGRAM_IDS || "").split(",").map(id => id.trim());

export async function POST(request: Request) {
    try {
        const { initData, withdrawalId } = await request.json();

        if (!initData || !withdrawalId) return NextResponse.json({ error: "Missing data" }, { status: 400 });

        const validation = validateTelegramInitData(initData, BOT_TOKEN);
        if (!validation.valid || !validation.user) return NextResponse.json({ error: "Invalid auth" }, { status: 403 });

        const userId = validation.user.id.toString();
        if (!ADMIN_IDS.includes(userId)) {
            return NextResponse.json({ error: "Access Denied" }, { status: 403 });
        }

        await adminDb.collection("withdrawals").doc(withdrawalId).update({
            status: "paid",
            processedAt: Date.now(),
            processedBy: userId
        });

        return NextResponse.json({ success: true });

    } catch (error) {
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}
