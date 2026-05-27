"use client";

import Image from "next/image";
import { useEffect, useState, useTransition } from "react";

import type { CVDocumentData } from "@/lib/cv-schema";
import {
  deleteCvMedia,
  ensureDraftCvDocument,
  resolveReadableMediaUrls,
  saveDraftCvDocument,
  uploadCvMedia,
} from "@/lib/firebase/cv-client";
import { seedCvDocument } from "@/lib/cv-schema";

function cardClassName() {
  return "rounded-3xl border border-brand-accent/50 bg-brand-secondary/40 p-6";
}

export function AdminMediaManager() {
  const [draft, setDraft] = useState<CVDocumentData | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [previewUrls, setPreviewUrls] = useState<Record<string, string>>({});
  const [pendingDelete, setPendingDelete] = useState<{ name: string; source: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    let active = true;

    const loadDraft = async () => {
      try {
        const nextDraft = await ensureDraftCvDocument();

        if (active) {
          setDraft(nextDraft);
        }
      } catch (error) {
        if (active) {
          setLoadError(error instanceof Error ? error.message : "Failed to load media.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadDraft();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    const loadPreviewUrls = async () => {
      if (!draft) {
        return;
      }

      try {
        const nextPreviewUrls = await resolveReadableMediaUrls(
          draft.media.map((asset) => asset.path || asset.url),
        );

        if (active) {
          setPreviewUrls(nextPreviewUrls);
        }
      } catch (error) {
        if (active) {
          setStatus(error instanceof Error ? error.message : "Failed to load media previews.");
        }
      }
    };

    void loadPreviewUrls();

    return () => {
      active = false;
    };
  }, [draft]);

  const persist = async (nextDraft: CVDocumentData, successMessage: string) => {
    const saved = await saveDraftCvDocument(nextDraft);
    setDraft(saved);
    setStatus(successMessage);
  };

  const handleUpload = (files: FileList | null) => {
    if (!draft || !files?.length) {
      return;
    }

    startTransition(() => {
      void (async () => {
        try {
          let nextDraft = draft;

          for (const file of Array.from(files)) {
            const asset = await uploadCvMedia(file);
            nextDraft = {
              ...nextDraft,
              media: [asset, ...nextDraft.media],
            };
          }

          await persist(nextDraft, "Media uploaded to draft.");
        } catch (error) {
          setStatus(error instanceof Error ? error.message : "Failed to upload media.");
        }
      })();
    });
  };

  const confirmDelete = () => {
    if (!draft) {
      return;
    }

    const assetSource = pendingDelete?.source;

    if (!assetSource) {
      return;
    }

    startTransition(() => {
      void (async () => {
        try {
          await deleteCvMedia(assetSource);

          const fallbackPhotos = seedCvDocument.personal.photos;
          const nextDraft = {
            ...draft,
            personal: {
              ...draft.personal,
              photos: {
                web:
                  draft.personal.photos.web === assetSource
                    ? fallbackPhotos.web
                    : draft.personal.photos.web,
                print:
                  draft.personal.photos.print === assetSource
                    ? fallbackPhotos.print
                    : draft.personal.photos.print,
              },
            },
            media: draft.media.filter((asset) => (asset.path || asset.url) !== assetSource),
          };

          setPreviewUrls((current) => {
            const next = { ...current };
            delete next[assetSource];
            return next;
          });

          setPendingDelete(null);
          await persist(nextDraft, "Media deleted from draft.");
        } catch (error) {
          setStatus(error instanceof Error ? error.message : "Failed to delete media.");
        }
      })();
    });
  };

  if (loading) {
    return <div className="text-brand-muted">Loading media library...</div>;
  }

  if (loadError || !draft) {
    return <div className="text-brand-muted">{loadError ?? "Unable to load media."}</div>;
  }

  return (
    <div className="space-y-6">
      <div className={cardClassName()}>
        <h1 className="text-3xl font-bold text-brand-text">Media library</h1>
        <p className="mt-2 text-sm text-brand-muted">
          Upload files to your S3 bucket, then assign them to the draft profile photo fields.
        </p>
        {status ? <p className="mt-3 text-sm text-brand">{status}</p> : null}

        <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed border-brand-accent/60 bg-brand-bg/40 px-6 py-12 text-center">
          <span className="text-sm font-semibold text-brand-text">Upload images or assets</span>
          <span className="mt-2 text-sm text-brand-muted">Files are stored under `cv-media/...` in your configured S3 bucket.</span>
          <input type="file" multiple className="hidden" onChange={(event) => handleUpload(event.target.files)} />
        </label>
      </div>

      {pendingDelete ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-md rounded-3xl border border-red-400/40 bg-brand-secondary p-6 shadow-2xl">
            <h2 className="text-xl font-semibold text-brand-text">Delete uploaded image?</h2>
            <p className="mt-3 text-sm text-brand-muted">
              <span className="font-semibold text-brand-text">{pendingDelete.name}</span> will be removed
              from S3 and unassigned from the draft photos if it is currently in use.
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                disabled={isPending}
                onClick={() => setPendingDelete(null)}
                className="rounded-full border border-brand-accent px-4 py-2 text-sm font-semibold text-brand-text disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isPending}
                onClick={confirmDelete}
                className="rounded-full border border-red-400/60 bg-red-500/15 px-4 py-2 text-sm font-semibold text-red-200 disabled:opacity-60"
              >
                Confirm delete
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-2">
        {draft.media.map((asset) => {
          const isImage = asset.contentType.startsWith("image/");
          const assetSource = asset.path || asset.url;
          const previewUrl = previewUrls[assetSource] ?? asset.url;

          return (
            <div key={asset.id} className={cardClassName()}>
              <div className="flex gap-5">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-3xl border border-brand-accent/40 bg-brand-bg/70">
                  {isImage ? (
                    <Image src={previewUrl} alt={asset.name} fill className="object-cover" unoptimized />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-brand-muted">FILE</div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-lg font-semibold text-brand-text">{asset.name}</h2>
                  <p className="mt-1 text-sm text-brand-muted">{asset.contentType}</p>
                  <p className="mt-3 break-all text-xs text-brand-muted">{asset.url}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" disabled={isPending} onClick={() => startTransition(() => { void persist({ ...draft, personal: { ...draft.personal, photos: { ...draft.personal.photos, web: assetSource } } }, "Updated the draft web photo."); })} className="rounded-full border border-brand-accent px-4 py-2 text-sm font-semibold text-brand-text disabled:opacity-60">Set as web photo</button>
                <button type="button" disabled={isPending} onClick={() => startTransition(() => { void persist({ ...draft, personal: { ...draft.personal, photos: { ...draft.personal.photos, print: assetSource } } }, "Updated the draft print photo."); })} className="rounded-full border border-brand-accent px-4 py-2 text-sm font-semibold text-brand-text disabled:opacity-60">Set as print photo</button>
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => setPendingDelete({ name: asset.name, source: assetSource })}
                  className="rounded-full border border-red-400/60 px-4 py-2 text-sm font-semibold text-red-200 disabled:opacity-60"
                >
                  Delete image
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
