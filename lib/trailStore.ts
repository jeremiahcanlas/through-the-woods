import { SAMPLE_TRAILS } from "@/data/trails";
import { isRecord } from "./guards";
import { createLocalStorageStore } from "./localStorageStore";
import { clearPhotos, deletePhotos } from "./photoStore";
import {
  getUploadedPhotoIds,
  isTrail,
  sortNewestFirst,
  type Trail,
} from "./trail";

const STORAGE_KEY = "through-the-woods:trail-changes";

/**
 * There is no backend, so the sample trails ship with the code and the
 * visitor's own changes live in localStorage on top of them: trails they
 * created or edited, and the ids of sample trails they deleted (a deleted
 * trail of their own is simply dropped from `saved`).
 */
type LocalTrailChanges = {
  saved: Trail[];
  deletedIds: string[];
};

const NO_CHANGES: LocalTrailChanges = { saved: [], deletedIds: [] };

const parseChanges = (stored: unknown): LocalTrailChanges | undefined => {
  if (!isRecord(stored) || !Array.isArray(stored.saved)) {
    return undefined;
  }

  const deletedIds = Array.isArray(stored.deletedIds)
    ? stored.deletedIds.filter((id) => typeof id === "string")
    : [];

  return { saved: stored.saved.filter(isTrail), deletedIds };
};

const changesStore = createLocalStorageStore(
  STORAGE_KEY,
  NO_CHANGES,
  parseChanges
);

const SAMPLE_TRAIL_IDS = new Set(SAMPLE_TRAILS.map((trail) => trail.id));

const applyChanges = (changes: LocalTrailChanges): Trail[] => {
  const savedIds = new Set(changes.saved.map((trail) => trail.id));
  const deletedIds = new Set(changes.deletedIds);

  const visibleTrails = [
    ...SAMPLE_TRAILS.filter((trail) => !savedIds.has(trail.id)),
    ...changes.saved,
  ].filter((trail) => !deletedIds.has(trail.id));

  return sortNewestFirst(visibleTrails);
};

// The merged list is built once per stored snapshot and shared by every
// caller, instead of once per component: the store hands back the same
// `changes` object until it changes, so comparing it by reference is enough.
let visibleTrailsCache:
  | { changes: LocalTrailChanges; trails: Trail[] }
  | undefined;

const getVisibleTrails = (changes: LocalTrailChanges): Trail[] => {
  if (visibleTrailsCache?.changes !== changes) {
    visibleTrailsCache = { changes, trails: applyChanges(changes) };
  }

  return visibleTrailsCache.trails;
};

/** All trails, newest first. */
export const useTrails = (): Trail[] =>
  getVisibleTrails(changesStore.useValue());

const findTrail = (trails: Trail[], id: string): Trail | undefined =>
  trails.find((trail) => trail.id === id);

export const useTrail = (id: string): Trail | undefined =>
  findTrail(useTrails(), id);

const findCurrentTrail = (id: string): Trail | undefined =>
  findTrail(getVisibleTrails(changesStore.read()), id);

const withoutIds = (ids: string[], removedIds: string[]): string[] => {
  const removed = new Set(removedIds);

  return ids.filter((id) => !removed.has(id));
};

// Photo cleanup is best effort: a blob left behind only takes up space.
const discardPhotos = (ids: string[]) => {
  if (ids.length > 0) {
    deletePhotos(ids).catch(() => undefined);
  }
};

/**
 * Creates the trail, or replaces the one with the same id. Returns false when
 * the browser couldn't store it.
 */
export const saveTrail = (trail: Trail): boolean => {
  const previousPhotoIds = getUploadedPhotoIds(findCurrentTrail(trail.id));
  const nextPhotoIds = getUploadedPhotoIds(trail);
  const changes = changesStore.read();

  const isSaved = changesStore.write({
    saved: [...changes.saved.filter(({ id }) => id !== trail.id), trail],
    deletedIds: changes.deletedIds,
  });

  // Saved: drop the photos the trail no longer uses. Not saved: drop the ones
  // the form just stored for it, which nothing points to now. The form still
  // holds them as drafts, so submitting again stores them again.
  discardPhotos(
    isSaved
      ? withoutIds(previousPhotoIds, nextPhotoIds)
      : withoutIds(nextPhotoIds, previousPhotoIds)
  );

  return isSaved;
};

/** Returns false when the browser couldn't store the change. */
export const deleteTrail = (id: string): boolean => {
  const photoIds = getUploadedPhotoIds(findCurrentTrail(id));
  const changes = changesStore.read();

  // Only a sample trail needs remembering as deleted: it ships with the code
  // and would otherwise come back. A visitor's own trail is gone once it
  // leaves `saved`.
  const isDeleted = changesStore.write({
    saved: changes.saved.filter((trail) => trail.id !== id),
    deletedIds: SAMPLE_TRAIL_IDS.has(id)
      ? [...changes.deletedIds, id]
      : changes.deletedIds,
  });

  if (isDeleted) {
    discardPhotos(photoIds);
  }

  return isDeleted;
};

/** Drops every local change and uploaded photo, restoring the original trails. */
export const resetTrails = () => {
  changesStore.clear();
  clearPhotos().catch(() => undefined);
};
