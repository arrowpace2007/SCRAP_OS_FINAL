import crypto from "crypto";

/**
 * Validates Telegram Web App initData
 * This is critical for security - verifies the request came from Telegram
 * 
 * @see https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
 */
export function validateTelegramInitData(initData: string, botToken: string): {
    valid: boolean;
    user?: {
        id: number;
        first_name: string;
        last_name?: string;
        username?: string;
        language_code?: string;
    };
} {
    try {
        const params = new URLSearchParams(initData);
        const hash = params.get("hash");

        if (!hash) {
            return { valid: false };
        }

        // Remove hash from params for verification
        params.delete("hash");

        // Sort params alphabetically and create data-check-string
        const entries = Array.from(params.entries());
        entries.sort((a, b) => a[0].localeCompare(b[0]));
        const dataCheckString = entries.map(([key, value]) => `${key}=${value}`).join("\n");

        // Create secret key: HMAC-SHA256 of bot token with "WebAppData"
        const secretKey = crypto
            .createHmac("sha256", "WebAppData")
            .update(botToken)
            .digest();

        // Calculate hash of data-check-string
        const calculatedHash = crypto
            .createHmac("sha256", secretKey)
            .update(dataCheckString)
            .digest("hex");

        if (calculatedHash !== hash) {
            return { valid: false };
        }

        // Parse user data
        const userData = params.get("user");
        if (userData) {
            return {
                valid: true,
                user: JSON.parse(userData),
            };
        }

        return { valid: true };
    } catch (error) {
        console.error("Error validating Telegram initData:", error);
        return { valid: false };
    }
}

/**
 * Extract Telegram user ID from initData without full validation
 * Use only for non-critical operations
 */
export function extractTelegramUserId(initData: string): number | null {
    try {
        const params = new URLSearchParams(initData);
        const userData = params.get("user");
        if (userData) {
            const user = JSON.parse(userData);
            return user.id;
        }
        return null;
    } catch {
        return null;
    }
}
