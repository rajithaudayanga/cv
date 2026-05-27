import "server-only";

import { cache } from "react";

import { cloneSeedCvDocument, normalizeCvDocument, type CVDocumentData } from "@/lib/cv-schema";
import { adminDb } from "@/lib/firebase/admin";
import { getReadableS3Url } from "@/lib/s3";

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
  if (!adminDb) {
    return cloneSeedCvDocument();
  }

  try {
    const snapshot = await adminDb.collection("cvContent").doc("published").get();

    if (!snapshot.exists) {
      return cloneSeedCvDocument();
    }

    return resolveDocumentAssetUrls(normalizeCvDocument(snapshot.data()));
  } catch (error) {
    console.error("Failed to load published CV content from Firestore.", error);
    return cloneSeedCvDocument();
  }
});
