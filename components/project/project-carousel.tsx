"use client";

import Image from "next/image";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface ProjectCarouselProps {
  images: string[];
  title: string;
}

export function ProjectCarousel({
  images,
  title,
}: ProjectCarouselProps) {
  return (
    <Carousel className="w-full">

      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem key={index}>
            <div
              className="
                overflow-hidden
                rounded-2xl
                border
              "
            >
              <Image
                src={image}
                alt={`${title} ${index + 1}`}
                width={1600}
                height={900}
                className="
                  aspect-video
                  w-full
                  object-cover
                "
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      {/* tombol kiri */}
      <CarouselPrevious
        className="
          left-2
          h-10
          w-10
          bg-background/90
          shadow-md
        "
      />

      {/* tombol kanan */}
      <CarouselNext
        className="
          right-2
          h-10
          w-10
          bg-background/90
          shadow-md
        "
      />

    </Carousel>
  );
}