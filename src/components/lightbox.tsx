"use client";

import { Image } from "antd";
import type { SitePhoto } from "@/data/photos";

export default function Lightbox({
  photos,
  current,
  onChange,
  onClose,
}: {
  photos: SitePhoto[];
  current: number;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  return (
    <Image.PreviewGroup
      items={photos.map((p) => ({ src: p.src, alt: p.alt }))}
      preview={{
        open: true,
        current,
        onChange: (i) => onChange(i),
        onOpenChange: (open) => {
          if (!open) onClose();
        },
      }}
    />
  );
}
