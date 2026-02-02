import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";

/**
 * POST /api/referral/register
 * 
 * Registers a referral relationship when a new user joins via a referral link.
 * 
 * Body: { referrerCode: "OP_123456789", newUserId: "987654321" }
 */
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { referrerCode, newUserId } = body;

        // Validate inputs
        if (!referrerCode || !newUserId) {
            return NextResponse.json(
                { error: "Missing referrerCode or newUserId" },
                { status: 400 }
            );
        }

        // Validate referrer code format (OP_XXXXXXXXX)
        if (!referrerCode.startsWith("OP_")) {
            return NextResponse.json(
                { error: "Invalid referrer code format" },
                { status: 400 }
            );
        }

        // Extract referrer's user ID from the code
        const referrerId = referrerCode.replace("OP_", "");

        // Prevent self-referral
        if (referrerId === newUserId) {
            return NextResponse.json(
                { error: "Cannot refer yourself" },
                { status: 400 }
            );
        }

        // Check if new user already has a referrer
        const newUserDoc = await adminDb.collection("users").doc(newUserId).get();

        if (newUserDoc.exists && newUserDoc.data()?.referredBy) {
            // User already has a referrer, skip
            return NextResponse.json({
                success: true,
                message: "User already has a referrer",
                alreadyReferred: true
            });
        }

        // Record the referral
        const batch = adminDb.batch();

        // Update new user's document with referrer info
        const newUserRef = adminDb.collection("users").doc(newUserId);
        batch.set(newUserRef, {
            referredBy: referrerCode,
            joinedAt: new Date().toISOString(),
        }, { merge: true });

        // Add to referrer's referrals subcollection
        const referralRef = adminDb
            .collection("users")
            .doc(referrerId)
            .collection("referrals")
            .doc(newUserId);

        batch.set(referralRef, {
            joinedAt: new Date().toISOString(),
        });

        // Credit bonus to referrer (+50 PTS)
        const referrerRef = adminDb.collection("users").doc(referrerId);
        const referrerDoc = await referrerRef.get();
        const currentBonus = referrerDoc.exists ? (referrerDoc.data()?.bonusCoins || 0) : 0;

        batch.set(referrerRef, {
            bonusCoins: currentBonus + 50,
        }, { merge: true });

        await batch.commit();

        return NextResponse.json({
            success: true,
            message: "Referral registered successfully",
            bonusGranted: 50
        });

    } catch (error) {
        console.error("Referral registration error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
