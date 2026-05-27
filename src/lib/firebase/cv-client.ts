"use client";

import { doc, getDoc, setDoc } from "firebase/firestore";

import { cloneSeedCvDocument, normalizeCvDocument, type CVDocumentData, type MediaAsset } from "@/lib/cv-schema";
import { getFirebaseClientServices } from "@/lib/firebase/client";

type CvStage = "draft" | "published";

function withoutUndefinedFields<T>(value: T): T {
  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).filter(([, entry]) => entry !== undefined),
  ) as T;
}

function getCvDocumentRef(stage: CvStage) {
  const { db } = getFirebaseClientServices();
  return doc(db, "cvContent", stage);
}

function nextTimestamp() {
  return new Date().toISOString();
}

function sanitizeFileName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/-+/g, "-");
}

export async function getCvDocument(stage: CvStage) {
  const snapshot = await getDoc(getCvDocumentRef(stage));
  return snapshot.exists() ? normalizeCvDocument(snapshot.data()) : null;
}

export async function ensureDraftCvDocument() {
  const existing = await getCvDocument("draft");

  if (existing) {
    return existing;
  }

  const seed = cloneSeedCvDocument();
  await saveDraftCvDocument(seed);
  return seed;
}

export async function saveDraftCvDocument(document: CVDocumentData) {
  const normalized = normalizeCvDocument({
    ...document,
    updatedAt: nextTimestamp(),
  });

  await setDoc(getCvDocumentRef("draft"), withoutUndefinedFields(normalized));
  return normalized;
}

export async function publishDraftCvDocument(document: CVDocumentData) {
  const normalized = normalizeCvDocument({
    ...document,
    updatedAt: nextTimestamp(),
    publishedAt: nextTimestamp(),
  });

  await setDoc(getCvDocumentRef("published"), withoutUndefinedFields(normalized));
  return normalized;
}

export async function uploadCvMedia(file: File): Promise<MediaAsset> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("/api/admin/media", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(payload?.error ?? "Failed to upload media.");
  }

  const asset = (await response.json()) as MediaAsset;

  return {
    ...asset,
    id: asset.id || `${Date.now()}-${sanitizeFileName(file.name)}`,
  };
}

export async function deleteCvMedia(path: string) {
  const response = await fetch("/api/admin/media", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ path }),
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(payload?.error ?? "Failed to delete media.");
  }
}

export async function resolveReadableMediaUrls(values: string[]) {
  if (!values.length) {
    return {} as Record<string, string>;
  }

  const response = await fetch("/api/admin/media/read-urls", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ values }),
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(payload?.error ?? "Failed to resolve media URLs.");
  }

  const payload = (await response.json()) as {
    urls?: Record<string, string>;
  };

  return payload.urls ?? {};
}
