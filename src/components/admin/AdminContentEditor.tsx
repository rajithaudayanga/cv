"use client";

import Image from "next/image";
import { useEffect, useState, useTransition } from "react";

import {
  cvIconKeys,
  normalizeCvDocument,
  type CVDocumentData,
  type CVIconKey,
  type Education,
  type HeroMetric,
  type Job,
  type MediaAsset,
  type Project,
  type SkillCategory,
} from "@/lib/cv-schema";
import {
  ensureDraftCvDocument,
  publishDraftCvDocument,
  resolveReadableMediaUrls,
  saveDraftCvDocument,
} from "@/lib/firebase/cv-client";

const emptyJob: Job = {
  title: "",
  company: "",
  period: "",
  bullets: [""],
};

const emptyEducation: Education = {
  degree: "",
  school: "",
  year: "",
};

const emptySkillCategory: SkillCategory = {
  title: "",
  icon: "code2",
  skills: [""],
};

const emptyProject: Project = {
  title: "",
  description: "",
  tags: [""],
  icon: "database",
};

const emptyHeroMetric: HeroMetric = {
  label: "",
  value: "",
};

function parseLines(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseCommaList(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildPhotoOptions(
  media: MediaAsset[],
  currentPhotos: CVDocumentData["personal"]["photos"],
) {
  const imageAssets = media.filter((asset) => asset.contentType.startsWith("image/"));
  const fallbackEntries = [currentPhotos.web, currentPhotos.print]
    .filter(Boolean)
    .filter((url, index, items) => items.indexOf(url) === index)
    .filter((url) => imageAssets.every((asset) => (asset.path || asset.url) !== url))
    .map((url) => ({
      id: `existing-${url}`,
      source: url,
      label: `Current selection (${url})`,
      previewUrl: url,
    }));

  return [
    ...fallbackEntries,
    ...imageAssets.map((asset) => ({
      id: asset.id,
      source: asset.path || asset.url,
      label: asset.name,
      previewUrl: asset.url,
    })),
  ];
}

function PhotoPicker({
  label,
  value,
  options,
  isOpen,
  onToggle,
  onSelect,
}: {
  label: string;
  value: string;
  options: Array<{ id: string; source: string; label: string; previewUrl: string }>;
  isOpen: boolean;
  onToggle: () => void;
  onSelect: (nextValue: string) => void;
}) {
  const selectedOption = options.find((option) => option.source === value) ?? null;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        className={`${fieldClassName()} flex items-center justify-between gap-3 text-left`}
        aria-expanded={isOpen}
      >
        <span className="flex min-w-0 items-center gap-3">
          {selectedOption ? (
            <Image
              src={selectedOption.previewUrl}
              alt={selectedOption.label}
              width={48}
              height={48}
              className="h-12 w-12 rounded-2xl object-cover"
              unoptimized
            />
          ) : (
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-dashed border-brand-accent/50 text-xs text-brand-muted">
              No image
            </span>
          )}
          <span className="min-w-0">
            <span className="block text-xs uppercase tracking-[0.2em] text-brand-muted">{label}</span>
            <span className="block truncate text-sm text-brand-text">
              {selectedOption ? selectedOption.label : `Select ${label.toLowerCase()}`}
            </span>
          </span>
        </span>
        <span className="text-xs text-brand-muted">{isOpen ? "Close" : "Choose"}</span>
      </button>

      {isOpen ? (
        <div className="absolute left-0 right-0 z-10 mt-2 max-h-72 overflow-y-auto rounded-3xl border border-brand-accent/50 bg-brand-secondary p-2 shadow-2xl">
          <button
            type="button"
            onClick={() => onSelect("")}
            className="flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left text-sm text-brand-muted transition hover:bg-brand-bg/60"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-dashed border-brand-accent/50 text-xs">
              None
            </span>
            <span>Clear selection</span>
          </button>
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelect(option.source)}
              className={`mt-2 flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left transition hover:bg-brand-bg/60 ${
                option.source === value ? "bg-brand-bg/70" : ""
              }`}
            >
              <Image
                src={option.previewUrl}
                alt={option.label}
                width={48}
                height={48}
                className="h-12 w-12 rounded-2xl object-cover"
                unoptimized
              />
              <span className="min-w-0">
                <span className="block truncate text-sm text-brand-text">{option.label}</span>
                <span className="block truncate text-xs text-brand-muted">{option.source}</span>
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-brand-accent/50 bg-brand-secondary/40 p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-brand-text">{title}</h2>
        <p className="mt-2 text-sm text-brand-muted">{description}</p>
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function fieldClassName() {
  return "w-full rounded-2xl border border-brand-accent/50 bg-brand-bg/70 px-4 py-3 text-sm text-brand-text outline-none transition focus:border-brand";
}

type PendingAction = "save" | "publish";

const actionDialogCopy: Record<
  PendingAction,
  { title: string; description: string; confirmLabel: string }
> = {
  save: {
    title: "Save draft changes?",
    description: "This will overwrite the current draft in admin storage without updating the public CV.",
    confirmLabel: "Yes, save draft",
  },
  publish: {
    title: "Publish draft live?",
    description: "This will push the current draft to the public CV and make it visible immediately.",
    confirmLabel: "Yes, publish live",
  },
};

export function AdminContentEditor() {
  const [draft, setDraft] = useState<CVDocumentData | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPending, startTransition] = useTransition();
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);
  const [openPhotoPicker, setOpenPhotoPicker] = useState<"web" | "print" | null>(null);
  const [previewUrls, setPreviewUrls] = useState<Record<string, string>>({});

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
          setLoadError(error instanceof Error ? error.message : "Failed to load draft content.");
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

      const values = draft.media
        .map((asset) => asset.path || asset.url)
        .concat([draft.personal.photos.web, draft.personal.photos.print])
        .filter(Boolean)
        .filter((value, index, items) => items.indexOf(value) === index);

      try {
        const nextPreviewUrls = await resolveReadableMediaUrls(values);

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

  const updateDraft = (updater: (current: CVDocumentData) => CVDocumentData) => {
    setDraft((current) => (current ? normalizeCvDocument(updater(current)) : current));
  };

  const persistDraft = () => {
    if (!draft) {
      return;
    }

    startTransition(() => {
      void (async () => {
        try {
          const saved = await saveDraftCvDocument(draft);
          setDraft(saved);
          setStatus("Draft saved.");
        } catch (error) {
          setStatus(error instanceof Error ? error.message : "Failed to save draft.");
        }
      })();
    });
  };

  const publishDraft = () => {
    if (!draft) {
      return;
    }

    startTransition(() => {
      void (async () => {
        try {
          const published = await publishDraftCvDocument(draft);
          setDraft(published);
          setStatus("Draft published to the live CV.");
        } catch (error) {
          setStatus(error instanceof Error ? error.message : "Failed to publish draft.");
        }
      })();
    });
  };

  const openConfirmation = (action: PendingAction) => {
    if (isPending) {
      return;
    }

    setPendingAction(action);
  };

  const closeConfirmation = () => {
    if (isPending) {
      return;
    }

    setPendingAction(null);
  };

  const confirmPendingAction = () => {
    if (!pendingAction) {
      return;
    }

    const action = pendingAction;
    setPendingAction(null);

    if (action === "save") {
      persistDraft();
      return;
    }

    publishDraft();
  };

  if (loading) {
    return <div className="text-brand-muted">Loading draft content...</div>;
  }

  if (loadError || !draft) {
    return <div className="text-brand-muted">{loadError ?? "Unable to load draft content."}</div>;
  }

  const photoOptions = buildPhotoOptions(draft.media, draft.personal.photos);
  const photoPickerOptions = photoOptions.map((option) => ({
    ...option,
    previewUrl: previewUrls[option.source] ?? option.previewUrl,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-brand-accent/50 bg-brand-secondary/40 p-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-brand-text">Draft content</h1>
          <p className="mt-2 text-sm text-brand-muted">
            Edit the draft document here, then publish when the public CV should update.
          </p>
          {status ? <p className="mt-3 text-sm text-brand">{status}</p> : null}
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => openConfirmation("save")}
            disabled={isPending}
            className="rounded-full border border-brand-accent px-5 py-3 text-sm font-semibold text-brand-text disabled:opacity-60"
          >
            Save draft
          </button>
          <button
            type="button"
            onClick={() => openConfirmation("publish")}
            disabled={isPending}
            className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
          >
            Publish live
          </button>
        </div>
      </div>

      {pendingAction ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4" role="dialog" aria-modal="true" aria-labelledby="admin-action-confirmation-title">
          <div className="w-full max-w-md rounded-3xl border border-brand-accent/50 bg-brand-bg p-6 shadow-2xl">
            <h2 id="admin-action-confirmation-title" className="text-xl font-bold text-brand-text">
              {actionDialogCopy[pendingAction].title}
            </h2>
            <p className="mt-3 text-sm text-brand-muted">{actionDialogCopy[pendingAction].description}</p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeConfirmation}
                disabled={isPending}
                className="rounded-full border border-brand-accent px-5 py-3 text-sm font-semibold text-brand-text disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmPendingAction}
                disabled={isPending}
                className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
              >
                {actionDialogCopy[pendingAction].confirmLabel}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <SectionCard title="Personal details" description="Primary identity, headline, contact details, and hero photos from uploaded media.">
        <div className="grid gap-4 md:grid-cols-2">
          <input className={fieldClassName()} value={draft.personal.name} onChange={(event) => updateDraft((current) => ({ ...current, personal: { ...current.personal, name: event.target.value } }))} placeholder="Name" />
          <input className={fieldClassName()} value={draft.personal.title} onChange={(event) => updateDraft((current) => ({ ...current, personal: { ...current.personal, title: event.target.value } }))} placeholder="Title" />
          <input className={fieldClassName()} value={draft.personal.tagline} onChange={(event) => updateDraft((current) => ({ ...current, personal: { ...current.personal, tagline: event.target.value } }))} placeholder="Tagline" />
          <input className={fieldClassName()} value={draft.personal.contact.location} onChange={(event) => updateDraft((current) => ({ ...current, personal: { ...current.personal, contact: { ...current.personal.contact, location: event.target.value } } }))} placeholder="Location" />
          <input className={fieldClassName()} value={draft.personal.contact.email} onChange={(event) => updateDraft((current) => ({ ...current, personal: { ...current.personal, contact: { ...current.personal.contact, email: event.target.value } } }))} placeholder="Email" />
          <input className={fieldClassName()} value={draft.personal.contact.phone} onChange={(event) => updateDraft((current) => ({ ...current, personal: { ...current.personal, contact: { ...current.personal.contact, phone: event.target.value } } }))} placeholder="Phone" />
          <input className={fieldClassName()} value={draft.personal.contact.linkedin} onChange={(event) => updateDraft((current) => ({ ...current, personal: { ...current.personal, contact: { ...current.personal.contact, linkedin: event.target.value } } }))} placeholder="LinkedIn" />
          <input className={fieldClassName()} value={draft.personal.contact.github} onChange={(event) => updateDraft((current) => ({ ...current, personal: { ...current.personal, contact: { ...current.personal.contact, github: event.target.value } } }))} placeholder="GitHub" />
          <PhotoPicker
            label="Web photo"
            value={draft.personal.photos.web}
            options={photoPickerOptions}
            isOpen={openPhotoPicker === "web"}
            onToggle={() => setOpenPhotoPicker((current) => (current === "web" ? null : "web"))}
            onSelect={(nextValue) => {
              updateDraft((current) => ({
                ...current,
                personal: { ...current.personal, photos: { ...current.personal.photos, web: nextValue } },
              }));
              setOpenPhotoPicker(null);
            }}
          />
          <PhotoPicker
            label="Print photo"
            value={draft.personal.photos.print}
            options={photoPickerOptions}
            isOpen={openPhotoPicker === "print"}
            onToggle={() => setOpenPhotoPicker((current) => (current === "print" ? null : "print"))}
            onSelect={(nextValue) => {
              updateDraft((current) => ({
                ...current,
                personal: { ...current.personal, photos: { ...current.personal.photos, print: nextValue } },
              }));
              setOpenPhotoPicker(null);
            }}
          />
        </div>
      </SectionCard>

      <SectionCard title="Summary" description="Primary summary text used in the hero, the summary section, and PDF exports.">
        <textarea className={`${fieldClassName()} min-h-36`} value={draft.summary} onChange={(event) => updateDraft((current) => ({ ...current, summary: event.target.value }))} />
      </SectionCard>

      <SectionCard title="Hero metrics" description="Short stats shown in the hero section. These are managed dynamically from admin.">
        <div className="space-y-3">
          {draft.heroMetrics.map((metric, index) => (
            <div key={`${metric.label}-${index}`} className="rounded-3xl border border-brand-accent/40 p-5">
              <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto]">
                <input
                  className={fieldClassName()}
                  value={metric.label}
                  onChange={(event) =>
                    updateDraft((current) => ({
                      ...current,
                      heroMetrics: current.heroMetrics.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, label: event.target.value } : item,
                      ),
                    }))
                  }
                  placeholder="Metric label"
                />
                <input
                  className={fieldClassName()}
                  value={metric.value}
                  onChange={(event) =>
                    updateDraft((current) => ({
                      ...current,
                      heroMetrics: current.heroMetrics.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, value: event.target.value } : item,
                      ),
                    }))
                  }
                  placeholder="Metric value"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((current) => ({
                      ...current,
                      heroMetrics: current.heroMetrics.filter((_, itemIndex) => itemIndex !== index),
                    }))
                  }
                  className="rounded-2xl border border-red-400/40 px-4 py-3 text-sm text-red-300"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => updateDraft((current) => ({ ...current, heroMetrics: [...current.heroMetrics, emptyHeroMetric] }))}
          className="rounded-full border border-brand-accent px-4 py-2 text-sm font-semibold"
        >
          Add hero metric
        </button>
      </SectionCard>

      <SectionCard title="Experience" description="Add, remove, and reorder experience entries. Bullets are one per line.">
        {draft.experience.map((job, index) => (
          <div key={`${job.title}-${index}`} className="rounded-3xl border border-brand-accent/40 p-5">
            <div className="mb-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => updateDraft((current) => { const next = [...current.experience]; if (index > 0) { [next[index - 1], next[index]] = [next[index], next[index - 1]]; } return { ...current, experience: next }; })} className="rounded-full border border-brand-accent px-3 py-1 text-xs">Move up</button>
              <button type="button" onClick={() => updateDraft((current) => { const next = [...current.experience]; if (index < next.length - 1) { [next[index + 1], next[index]] = [next[index], next[index + 1]]; } return { ...current, experience: next }; })} className="rounded-full border border-brand-accent px-3 py-1 text-xs">Move down</button>
              <button type="button" onClick={() => updateDraft((current) => ({ ...current, experience: current.experience.filter((_, itemIndex) => itemIndex !== index) }))} className="rounded-full border border-red-400/40 px-3 py-1 text-xs text-red-300">Remove</button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <input className={fieldClassName()} value={job.title} onChange={(event) => updateDraft((current) => ({ ...current, experience: current.experience.map((entry, itemIndex) => itemIndex === index ? { ...entry, title: event.target.value } : entry) }))} placeholder="Role title" />
              <input className={fieldClassName()} value={job.company} onChange={(event) => updateDraft((current) => ({ ...current, experience: current.experience.map((entry, itemIndex) => itemIndex === index ? { ...entry, company: event.target.value } : entry) }))} placeholder="Company" />
              <input className={fieldClassName()} value={job.period} onChange={(event) => updateDraft((current) => ({ ...current, experience: current.experience.map((entry, itemIndex) => itemIndex === index ? { ...entry, period: event.target.value } : entry) }))} placeholder="Period" />
            </div>

            <textarea className={`${fieldClassName()} mt-4 min-h-32`} value={job.bullets.join("\n")} onChange={(event) => updateDraft((current) => ({ ...current, experience: current.experience.map((entry, itemIndex) => itemIndex === index ? { ...entry, bullets: parseLines(event.target.value) } : entry) }))} placeholder="One bullet per line" />
          </div>
        ))}
        <button type="button" onClick={() => updateDraft((current) => ({ ...current, experience: [...current.experience, emptyJob] }))} className="rounded-full border border-brand-accent px-4 py-2 text-sm font-semibold">Add experience</button>
      </SectionCard>

      <SectionCard title="Education" description="Academic entries shown in the experience column and PDF outputs.">
        {draft.education.map((entry, index) => (
          <div key={`${entry.degree}-${index}`} className="grid gap-4 rounded-3xl border border-brand-accent/40 p-5 md:grid-cols-4">
            <input className={fieldClassName()} value={entry.degree} onChange={(event) => updateDraft((current) => ({ ...current, education: current.education.map((item, itemIndex) => itemIndex === index ? { ...item, degree: event.target.value } : item) }))} placeholder="Degree" />
            <input className={fieldClassName()} value={entry.school} onChange={(event) => updateDraft((current) => ({ ...current, education: current.education.map((item, itemIndex) => itemIndex === index ? { ...item, school: event.target.value } : item) }))} placeholder="School" />
            <input className={fieldClassName()} value={entry.year} onChange={(event) => updateDraft((current) => ({ ...current, education: current.education.map((item, itemIndex) => itemIndex === index ? { ...item, year: event.target.value } : item) }))} placeholder="Year" />
            <button type="button" onClick={() => updateDraft((current) => ({ ...current, education: current.education.filter((_, itemIndex) => itemIndex !== index) }))} className="rounded-2xl border border-red-400/40 px-4 py-3 text-sm text-red-300">Remove</button>
          </div>
        ))}
        <button type="button" onClick={() => updateDraft((current) => ({ ...current, education: [...current.education, emptyEducation] }))} className="rounded-full border border-brand-accent px-4 py-2 text-sm font-semibold">Add education</button>
      </SectionCard>

      <SectionCard title="Skills" description="Choose an icon key and list skills separated by commas.">
        {draft.skills.map((category, index) => (
          <div key={`${category.title}-${index}`} className="rounded-3xl border border-brand-accent/40 p-5">
            <div className="grid gap-4 md:grid-cols-[1fr_180px_auto]">
              <input className={fieldClassName()} value={category.title} onChange={(event) => updateDraft((current) => ({ ...current, skills: current.skills.map((item, itemIndex) => itemIndex === index ? { ...item, title: event.target.value } : item) }))} placeholder="Category title" />
              <select className={fieldClassName()} value={category.icon} onChange={(event) => updateDraft((current) => ({ ...current, skills: current.skills.map((item, itemIndex) => itemIndex === index ? { ...item, icon: event.target.value as CVIconKey } : item) }))}>
                {cvIconKeys.map((icon) => (
                  <option key={icon} value={icon}>{icon}</option>
                ))}
              </select>
              <button type="button" onClick={() => updateDraft((current) => ({ ...current, skills: current.skills.filter((_, itemIndex) => itemIndex !== index) }))} className="rounded-2xl border border-red-400/40 px-4 py-3 text-sm text-red-300">Remove</button>
            </div>

            <textarea className={`${fieldClassName()} mt-4 min-h-28`} value={category.skills.join(", ")} onChange={(event) => updateDraft((current) => ({ ...current, skills: current.skills.map((item, itemIndex) => itemIndex === index ? { ...item, skills: parseCommaList(event.target.value) } : item) }))} placeholder="Comma separated skills" />
          </div>
        ))}
        <button type="button" onClick={() => updateDraft((current) => ({ ...current, skills: [...current.skills, emptySkillCategory] }))} className="rounded-full border border-brand-accent px-4 py-2 text-sm font-semibold">Add skill category</button>
      </SectionCard>

      <SectionCard title="Projects" description="Featured project cards for the public CV. Tags are comma separated.">
        {draft.projects.map((project, index) => (
          <div key={`${project.title}-${index}`} className="rounded-3xl border border-brand-accent/40 p-5">
            <div className="grid gap-4 md:grid-cols-[1fr_180px_auto]">
              <input className={fieldClassName()} value={project.title} onChange={(event) => updateDraft((current) => ({ ...current, projects: current.projects.map((item, itemIndex) => itemIndex === index ? { ...item, title: event.target.value } : item) }))} placeholder="Project title" />
              <select className={fieldClassName()} value={project.icon} onChange={(event) => updateDraft((current) => ({ ...current, projects: current.projects.map((item, itemIndex) => itemIndex === index ? { ...item, icon: event.target.value as CVIconKey } : item) }))}>
                {cvIconKeys.map((icon) => (
                  <option key={icon} value={icon}>{icon}</option>
                ))}
              </select>
              <button type="button" onClick={() => updateDraft((current) => ({ ...current, projects: current.projects.filter((_, itemIndex) => itemIndex !== index) }))} className="rounded-2xl border border-red-400/40 px-4 py-3 text-sm text-red-300">Remove</button>
            </div>

            <textarea className={`${fieldClassName()} mt-4 min-h-28`} value={project.description} onChange={(event) => updateDraft((current) => ({ ...current, projects: current.projects.map((item, itemIndex) => itemIndex === index ? { ...item, description: event.target.value } : item) }))} placeholder="Project description" />
            <input className={`${fieldClassName()} mt-4`} value={project.tags.join(", ")} onChange={(event) => updateDraft((current) => ({ ...current, projects: current.projects.map((item, itemIndex) => itemIndex === index ? { ...item, tags: parseCommaList(event.target.value) } : item) }))} placeholder="Comma separated tags" />
          </div>
        ))}
        <button type="button" onClick={() => updateDraft((current) => ({ ...current, projects: [...current.projects, emptyProject] }))} className="rounded-full border border-brand-accent px-4 py-2 text-sm font-semibold">Add project</button>
      </SectionCard>

      <SectionCard title="Media references" description="Draft media already uploaded to Firebase Storage. Remove references here or manage uploads in the media tab.">
        <div className="space-y-3">
          {draft.media.map((asset, index) => (
            <div key={asset.id} className="flex flex-col gap-3 rounded-3xl border border-brand-accent/40 p-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-semibold text-brand-text">{asset.name}</p>
                <p className="text-sm text-brand-muted">{asset.url}</p>
              </div>
              <button type="button" onClick={() => updateDraft((current) => ({ ...current, media: current.media.filter((_, itemIndex) => itemIndex !== index) }))} className="rounded-full border border-red-400/40 px-4 py-2 text-sm text-red-300">Remove reference</button>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
