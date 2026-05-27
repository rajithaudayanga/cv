import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

import { getFirebaseClientConfig } from "@/lib/firebase/env";

export function getFirebaseClientServices() {
  const config = getFirebaseClientConfig();

  if (!config) {
    throw new Error("Firebase client configuration is missing.");
  }

  const app = getApps().length > 0 ? getApp() : initializeApp(config);

  return {
    app,
    auth: getAuth(app),
    db: getFirestore(app),
  };
}
