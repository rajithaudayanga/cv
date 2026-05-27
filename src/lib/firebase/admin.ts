import "server-only";

import { cert, getApp, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

const firebaseAdminProjectId = process.env.FIREBASE_PROJECT_ID ?? process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const firebaseAdminClientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const firebaseAdminPrivateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

export const hasFirebaseAdminConfig = Boolean(
  firebaseAdminProjectId && firebaseAdminClientEmail && firebaseAdminPrivateKey,
);

export const adminApp = hasFirebaseAdminConfig
  ? getApps().length > 0
    ? getApp()
    : initializeApp({
        credential: cert({
          projectId: firebaseAdminProjectId,
          clientEmail: firebaseAdminClientEmail,
          privateKey: firebaseAdminPrivateKey,
        }),
        storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      })
  : null;

export const adminDb = adminApp ? getFirestore(adminApp) : null;
export const adminAuth = adminApp ? getAuth(adminApp) : null;
