import { useEffect, useRef, useState } from "react";

import { toaster } from "@/components/ui/Toaster";
import { COPY } from "@/data/copy";
import { savePhoto } from "@/lib/photoStore";
import { resizePhoto } from "@/lib/resizePhoto";
import {
  getPhotoKey,
  MAX_PHOTOS_PER_TRAIL,
  type TrailPhoto,
} from "@/lib/trail";

/** A picked photo that isn't stored yet; it is written on submit. */
export type PendingPhoto = {
  kind: "pending";
  id: string;
  blob: Blob;
  previewUrl: string;
};

export type PhotoDraft = TrailPhoto | PendingPhoto;

// Larger files are refused before decoding: a phone photo is 3–12 MB, and
// decoding a huge image can freeze the tab or run it out of memory.
const MAX_FILE_MEGABYTES = 25;
const BYTES_PER_MEGABYTE = 1024 * 1024;

const joinNames = (files: File[]): string =>
  files.map((file) => file.name).join(", ");

// The file picker's accept="image/*" is only a hint: "All files" in the
// dialog gets around it. An empty type is let through, because some
// browsers report none for HEIC; decoding then decides.
const isImageFile = (file: File): boolean =>
  file.type === "" || file.type.startsWith("image/");

const isWithinSizeLimit = (file: File): boolean =>
  file.size <= MAX_FILE_MEGABYTES * BYTES_PER_MEGABYTE;

export const getDraftKey = (draft: PhotoDraft): string =>
  draft.kind === "pending" ? draft.id : getPhotoKey(draft);

/**
 * The photo list while a trail form is open. New photos are only resized and
 * previewed here; nothing reaches IndexedDB until `commitDrafts` runs on
 * submit, so an abandoned form leaves nothing behind.
 */
export const usePhotoDrafts = (initialPhotos: TrailPhoto[]) => {
  const [drafts, setDrafts] = useState<PhotoDraft[]>(initialPhotos);
  const [isAdding, setIsAdding] = useState(false);
  // Every preview URL still alive, so all of them are released on unmount.
  const previewUrlsRef = useRef(new Set<string>());
  // Resizing is async: the form can unmount (Cancel, navigation) while it
  // runs, after the cleanup below has already released the previews.
  const isMountedRef = useRef(false);

  useEffect(() => {
    const previewUrls = previewUrlsRef.current;
    // Set here rather than in useRef's initial value: in development React
    // runs this effect, its cleanup and the effect again, and the flag has to
    // end up true.
    isMountedRef.current = true;

    return () => {
      isMountedRef.current = false;
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const releasePreview = (draft: PhotoDraft) => {
    if (draft.kind === "pending") {
      URL.revokeObjectURL(draft.previewUrl);
      previewUrlsRef.current.delete(draft.previewUrl);
    }
  };

  const addFiles = async (files: File[]) => {
    const notImages = files.filter((file) => !isImageFile(file));
    const tooLarge = files.filter(
      (file) => isImageFile(file) && !isWithinSizeLimit(file)
    );
    const usableFiles = files.filter(
      (file) => isImageFile(file) && isWithinSizeLimit(file)
    );

    if (notImages.length > 0) {
      toaster.create({ type: "error", ...COPY.photos.notImages(joinNames(notImages)) });
    }
    if (tooLarge.length > 0) {
      toaster.create({
        type: "error",
        ...COPY.photos.tooLarge(joinNames(tooLarge), MAX_FILE_MEGABYTES),
      });
    }

    const freeSlots = Math.max(MAX_PHOTOS_PER_TRAIL - drafts.length, 0);
    const acceptedFiles = usableFiles.slice(0, freeSlots);

    if (acceptedFiles.length < usableFiles.length) {
      toaster.create({
        type: "warning",
        ...COPY.photos.tooMany(MAX_PHOTOS_PER_TRAIL),
      });
    }

    setIsAdding(true);
    const results = await Promise.allSettled(acceptedFiles.map(resizePhoto));

    // A preview URL made now would never be revoked, keeping its blob alive.
    if (!isMountedRef.current) {
      return;
    }

    const added: PendingPhoto[] = [];
    const unreadableNames: string[] = [];

    results.forEach((result, index) => {
      if (result.status === "rejected") {
        unreadableNames.push(acceptedFiles[index].name);
        return;
      }

      const previewUrl = URL.createObjectURL(result.value);
      previewUrlsRef.current.add(previewUrl);
      added.push({
        kind: "pending",
        id: crypto.randomUUID(),
        blob: result.value,
        previewUrl,
      });
    });

    setDrafts((current) => [...current, ...added]);
    setIsAdding(false);

    if (unreadableNames.length > 0) {
      toaster.create({
        type: "error",
        ...COPY.photos.unreadable(unreadableNames.join(", ")),
      });
    }
  };

  const removeDraft = (key: string) => {
    const draft = drafts.find((candidate) => getDraftKey(candidate) === key);

    if (draft) {
      releasePreview(draft);
    }

    setDrafts(drafts.filter((candidate) => getDraftKey(candidate) !== key));
  };

  const resetDrafts = () => {
    drafts.forEach(releasePreview);
    setDrafts(initialPhotos);
  };

  /** Stores new photos in IndexedDB; returns the list to save on the trail. */
  const commitDrafts = (): Promise<TrailPhoto[]> =>
    Promise.all(
      drafts.map(async (draft): Promise<TrailPhoto> => {
        if (draft.kind !== "pending") {
          return draft;
        }

        await savePhoto(draft.id, draft.blob);

        return { kind: "uploaded", id: draft.id, alt: "" };
      })
    );

  return { drafts, isAdding, addFiles, removeDraft, resetDrafts, commitDrafts };
};
