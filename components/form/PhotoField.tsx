"use client";

import { Box, Button, IconButton, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import { useRef, type ChangeEvent } from "react";
import { HiOutlinePhotograph, HiX } from "react-icons/hi";

import { COPY } from "@/data/copy";
import { MAX_PHOTOS_PER_TRAIL } from "@/lib/trail";
import { TrailPhotoImage } from "../photos/TrailPhotoImage";
import styles from "./PhotoField.module.css";
import { getDraftKey, type PhotoDraft } from "./usePhotoDrafts";

const THUMBNAIL_SIZES = "120px";

const DraftImage = ({ draft, alt }: { draft: PhotoDraft; alt: string }) =>
  draft.kind === "pending" ? (
    <Image
      src={draft.previewUrl}
      alt={alt}
      fill
      sizes={THUMBNAIL_SIZES}
      className={styles.preview}
      // A local preview URL; there is nothing for Next's optimizer to fetch.
      unoptimized
    />
  ) : (
    <TrailPhotoImage photo={draft} alt={alt} sizes={THUMBNAIL_SIZES} />
  );

type PhotoFieldProps = {
  trailTitle: string;
  drafts: PhotoDraft[];
  isAdding: boolean;
  onAddFiles: (files: File[]) => void;
  onRemove: (key: string) => void;
};

export const PhotoField = ({
  trailTitle,
  drafts,
  isAdding,
  onAddFiles,
  onRemove,
}: PhotoFieldProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isFull = drafts.length >= MAX_PHOTOS_PER_TRAIL;

  const handleFilesPicked = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.currentTarget.files ?? []);
    // Cleared so picking the same file again still fires a change event.
    event.currentTarget.value = "";

    if (files.length > 0) {
      onAddFiles(files);
    }
  };

  return (
    // No label of its own: the form section's "Photos" heading names it.
    <Stack gap="3">
      {drafts.length > 0 && (
        <SimpleGrid columns={{ base: 3, sm: 4 }} gap="2">
          {drafts.map((draft, index) => (
            <Box
              key={getDraftKey(draft)}
              position="relative"
              aspectRatio="1"
              borderRadius="md"
              overflow="hidden"
              bg="blackAlpha.600"
            >
              <DraftImage
                draft={draft}
                alt={COPY.photos.alt(
                  trailTitle || COPY.photos.newTrailTitle,
                  index + 1
                )}
              />
              <IconButton
                aria-label={COPY.photos.remove}
                size="2xs"
                rounded="full"
                colorPalette="red"
                position="absolute"
                top="1"
                right="1"
                onClick={() => onRemove(getDraftKey(draft))}
              >
                <HiX />
              </IconButton>
            </Box>
          ))}
        </SimpleGrid>
      )}

      {/* No name: files are read from state, not submitted with the form. */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={handleFilesPicked}
      />
      <Button
        variant="outline"
        size="sm"
        alignSelf="start"
        loading={isAdding}
        loadingText={COPY.photos.adding}
        disabled={isFull}
        onClick={() => fileInputRef.current?.click()}
      >
        <HiOutlinePhotograph /> {COPY.photos.add}
      </Button>
      <Text fontSize="xs" color="fg.muted">
        {COPY.photos.helper(MAX_PHOTOS_PER_TRAIL)}
      </Text>
    </Stack>
  );
};
