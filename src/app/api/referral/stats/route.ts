import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";
import crypto from "crypto";

/**
 * GET /api/referral/stats
 * 
 * Returns the referral stats for the authenticated user.
 * 
 * Headers: X-Telegram-Init-Data (for user verification)
 * 
 * Response: { unitsRecruited: number, bonusEarnings: number, referralCode: string }
 */
export async function GET(request: NextRequest) {
    try {
        const initData = request.headers.get("X-Telegram-Init-Data");

        // In production, verify initData with Telegram's hash
        // For now, extract user ID from initData
        let userId: string | null = null;

        if (initData) {
            try {
                // Parse initData (URL encoded query string format)
                const params = new URLSearchParams(initData);
                const userParam = params.get("user");

                if (userParam) {
                    const user = JSON.parse(decodeURIComponent(userParam));
                    userId = user.id?.toString();
                }
            } catch (e) {
                console.error("Failed to parse initData:", e);
            }
        }

        // Development fallback
        if (!userId && process.env.NODE_ENV === "development") {
            userId = "dev_user_123";
        }

        if (!userId) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        // Fetch user's referral stats
        const userRef = adminDb.collection("users").doc(userId);
        const referralsRef = userRef.collection("referrals");

        const [userDoc, referralsSnapshot] = await Promise.all([
            userRef.get(),
            referralsRef.get()
        ]);

        const bonusEarnings = userDoc.exists ? (userDoc.data()?.bonusCoins || 0) : 0;
        const unitsRecruited = referralsSnapshot.size;

        return NextResponse.json({
            success: true,
            referralCode: `OP_${userId}`,
            unitsRecruited,
            bonusEarnings
        });

    } catch (error) {
        console.error("Referral stats error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
