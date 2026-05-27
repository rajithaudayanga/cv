import "server-only";

import { getApp, getApps, initializeApp } from "firebase/app";
import { doc, getDoc, getFirestore } from "firebase/firestore/lite";
import { cache } from "react";

import { cloneSeedCvDocument, normalizeCvDocument, type CVDocumentData } from "@/lib/cv-schema";
import { adminDb } from "@/lib/firebase/admin";
import { getFirebaseClientConfig, hasFirebaseClientConfig } from "@/lib/firebase/env";
import { getReadableS3Url } from "@/lib/s3";

type PublishedCvSource = "firebase-admin" | "firebase-client" | "seed";

function logPublishedCvResolution(source: PublishedCvSource, details?: string) {
  const suffix = details ? ` (${details})` : "";
  console.info(`[cv-store] Resolved published CV from ${source}${suffix}.`);
}

function getFirebaseClientDb() {
  const config = getFirebaseClientConfig();

  if (!config) {
    return null;
  }

  const app = getApps().length > 0 ? getApp() : initializeApp(config);
  return getFirestore(app);
}

async function fetchPublishedCvDocument() {
  const db = getFirebaseClientDb();

  if (!db) {
    return null;
  }

  const snapshot = await getDoc(doc(db, "cvContent", "published"));
  return snapshot.exists() ? normalizeCvDocument(snapshot.data()) : null;
}

async function resolveDocumentAssetUrls(document: CVDocumentData) {
  const [webPhoto, printPhoto, media] = await Promise.all([
    getReadableS3Url(document.personal.photos.web),
    getReadableS3Url(document.personal.photos.print),
    Promise.all(
      document.media.map(async (asset) => ({
        ...asset,
        url: await getReadableS3Url(asset.path || asset.url),
      })),
    ),
  ]);

  return {
    ...document,
    personal: {
      ...document.personal,
      photos: {
        web: webPhoto,
        print: printPhoto,
      },
    },
    media,
  };
}

export const getPublishedCvDocument = cache(async () => {
  try {
    if (adminDb) {
      const snapshot = await adminDb.collection("cvContent").doc("published").get();

      if (!snapshot.exists) {
        logPublishedCvResolution("seed", "published document missing in Firestore");
        return cloneSeedCvDocument();
      }

      logPublishedCvResolution("firebase-admin");
      return resolveDocumentAssetUrls(normalizeCvDocument(snapshot.data()));
    }
  } catch (error) {
    console.error("Failed to load published CV content from Firestore via Firebase Admin.", error);
  }

  if (hasFirebaseClientConfig) {
    try {
      const document = await fetchPublishedCvDocument();

      if (!document) {
        logPublishedCvResolution("seed", "published document missing in Firestore client fallback");
        return cloneSeedCvDocument();
      }

      logPublishedCvResolution("firebase-client", "Firebase Admin unavailable");
      return resolveDocumentAssetUrls(document);
    } catch (error) {
      console.error("Failed to load published CV content from Firestore via Firebase client fallback.", error);
    }
  } else {
    logPublishedCvResolution("seed", "Firebase configuration missing");
  }

  if (hasFirebaseClientConfig) {
    logPublishedCvResolution("seed", "Firebase client fallback failed");
  }

  return cloneSeedCvDocument();
});
