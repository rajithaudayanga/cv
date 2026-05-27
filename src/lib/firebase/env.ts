const firebaseClientConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const adminAllowlistEmails = (process.env.NEXT_PUBLIC_ADMIN_ALLOWLIST_EMAILS ?? "")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export const hasFirebaseClientConfig = Object.values(firebaseClientConfig).every(
  (value) => typeof value === "string" && value.length > 0,
);

export function getFirebaseClientConfig() {
  return hasFirebaseClientConfig ? (firebaseClientConfig as Record<string, string>) : null;
}

export function isAllowedAdminEmail(email?: string | null) {
  return typeof email === "string" && adminAllowlistEmails.includes(email.trim().toLowerCase());
}
