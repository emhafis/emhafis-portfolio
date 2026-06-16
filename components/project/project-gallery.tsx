"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type ProjectGalleryProps = {
  images: string[];
  title: string;
};

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">

      {/* MAIN IMAGE */}
      <div className="md:col-span-3">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border bg-muted shadow-sm">
          <Image
            src={images[activeIndex]}
            alt={`${title} - Preview ${activeIndex + 1}`}
            fill
            priority
            sizes="(max-w-6xl) 75vw, 100vw"
            className="object-fit object-center transition-all duration-300"
          />
        </div>
      </div>


      {/* THUMBNAILS */}
      {images.length > 1 && (
        <div className="md:col-span-1">
          <div
            className={cn(
              // MOBILE: horizontal scroll
              "flex gap-3 overflow-x-auto pb-2",

              // DESKTOP: vertical scroll
              "md:flex-col md:overflow-y-auto md:overflow-x-hidden",

              // batas scroll
              "max-h-[120px] md:max-h-[450px]",

              "scrollbar-thin scrollbar-thumb-muted-foreground/20"
            )}
          >
            {images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  // PENTING: jangan biarkan mengecil
                  "relative aspect-[16/10] shrink-0 overflow-hidden rounded-md border-2 bg-muted",

                  // ukuran thumbnail
                  "h-20 w-32 md:h-auto md:w-full",

                  "transition-all hover:opacity-90",

                  activeIndex === index
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-transparent opacity-60"
                )}
                aria-label={`View image ${index + 1}`}
              >
                <Image
                  src={image}
                  alt={`${title} thumbnail ${index + 1}`}
                  fill
                  sizes="(max-w-md) 128px, 250px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}