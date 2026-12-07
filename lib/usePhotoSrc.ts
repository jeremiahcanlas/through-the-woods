import { useEffect, useState } from "react";

import { loadPhoto } from "./photoStore";
import type { TrailPhoto } from "./trail";

type LoadedPhoto = { id: string; url: string };

/**
 * A URL the browser can display: the public path for published photos, or an
 * object URL for an uploaded photo once it has been read from IndexedDB
 * (undefined until then, and always on the server).
 */
export const usePhotoSrc = (photo: TrailPhoto): string | undefined => {
  const uploadedId = photo.kind === "uploaded" ? photo.id : undefined;
  const [loaded, setLoaded] = useState<LoadedPhoto>();

  useEffect(() => {
    if (!uploadedId) {
      return undefined;
    }

    let isCurrent = true;
    let objectUrl: string | undefined;

    loadPhoto(uploadedId)
      .then((blob) => {
        if (!isCurrent || !blob) {
          return;
        }

        objectUrl = URL.createObjectURL(blob);
        setLoaded({ id: uploadedId, url: objectUrl });
      })
      // A missing or unreadable photo just keeps showing its placeholder.
      .catch(() => undefined);

    return () => {
      isCurrent = false;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [uploadedId]);

  if (photo.kind === "published") {
    return photo.src;
  }

  // Ignore a URL left over from a previous photo while the new one loads.
  return loaded?.id === photo.id ? loaded.url : undefined;
};
