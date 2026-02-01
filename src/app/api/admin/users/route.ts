import { NextResponse } from "next/server";
import { validateTelegramInitData } from "@/lib/telegram/auth";
import { adminDb } from "@/lib/firebase/admin";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";
const ADMIN_IDS = (process.env.ADMIN_TELEGRAM_IDS || "").split(",").map(id => id.trim());

export async function GET(request: Request) {
    try {
        // 1. Get initData from header
        const initData = request.headers.get("X-Telegram-Init-Data");

        if (!initData) {
            return NextResponse.json({ error: "Missing initData" }, { status: 401 });
        }

        // 2. Validate Telegram Auth
        const validation = validateTelegramInitData(initData, BOT_TOKEN);
        if (!validation.valid || !validation.user) {
            return NextResponse.json({ error: "Invalid authentication" }, { status: 403 });
        }

        // 3. Check Admin Permissions
        const userId = validation.user.id.toString();

        // Allow access if ADMIN_IDS includes the user ID (OR if in dev mode and no admins defined?)
        // Strict security: Must be in list.
        if (!ADMIN_IDS.includes(userId)) {
            // For easier development if user hasn't set it yet, maybe log a warning?
            console.warn(`Access Attempt Denied for User: ${userId}. Admins: ${ADMIN_IDS}`);
            return NextResponse.json({
                error: "Access Denied: Not an Admin",
                yourId: userId
            }, { status: 403 });
        }

        // 4. Fetch Users from Firestore
        const snapshot = await adminDb.collection("users")
            .orderBy("lastUpdateTime", "desc")
            .limit(50) // Pagination limit
            .get();

        const users = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        return NextResponse.json({ users });

    } catch (error) {
        console.error("Admin API Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
