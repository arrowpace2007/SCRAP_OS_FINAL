import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

// Initialize Firebase Admin SDK (server-side only)
// NOTE: In production, use a service account key file or environment variables

function initAdmin() {
    if (getApps().length === 0) {
        // For development, use application default credentials
        // For production, set GOOGLE_APPLICATION_CREDENTIALS env var
        // or use the service account JSON

        const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

        if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
            // Production: Use service account
            const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
            initializeApp({
                credential: cert(serviceAccount),
                projectId,
            });
        } else {
            // Development: Use project ID only (requires gcloud auth)
            initializeApp({
                projectId,
            });
        }
    }
    return getFirestore();
}

export const adminDb = initAdmin();
