"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { type ComponentProps, useRef, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";

export type GalleryImageItem = {
  path: string;
  description?: string;
};

export type GalleryVideoItem = {
  path: string;
  description?: string;
};

type GalleryMediaItem =
  | (GalleryImageItem & { kind: "image" })
  | (GalleryVideoItem & { kind: "video" });

type ImageGalleryProps = {
  label?: string;
  images?: GalleryImageItem[];
  imagesLight?: GalleryImageItem[];
  imagesDark?: GalleryImageItem[];
  videos?: GalleryVideoItem[];
};

function GalleryImage(
  props: Pick<
    ComponentProps<typeof Image>,
    "src" | "alt" | "width" | "height" | "sizes" | "className"
  >,
) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div
      className="relative max-w-full overflow-hidden rounded-lg"
      aria-busy={isLoading}
    >
      {isLoading && (
        <Skeleton
          className="absolute inset-0 rounded-none"
          aria-hidden="true"
        />
      )}
      <Image
        {...props}
        className={`${props.className ?? ""} ${isLoading ? "opacity-0" : "opacity-100"}`}
        onLoad={() => setIsLoading(false)}
        onError={() => setIsLoading(false)}
      />
    </div>
  );
}

function GalleryVideo({
  src,
  ariaLabel,
  className,
  controls = false,
}: {
  src: string;
  ariaLabel: string;
  className?: string;
  controls?: boolean;
}) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div
      className="relative max-w-full overflow-hidden rounded-lg"
      aria-busy={isLoading}
    >
      {isLoading && (
        <Skeleton
          className="absolute inset-0 rounded-none"
          aria-hidden="true"
        />
      )}
      <video
        src={src}
        aria-label={ariaLabel}
        autoPlay
        loop
        muted
        playsInline
        controls={controls}
        preload="metadata"
        className={`${className ?? ""} ${isLoading ? "opacity-0" : "opacity-100"}`}
        onLoadedData={() => setIsLoading(false)}
        onError={() => setIsLoading(false)}
      />
    </div>
  );
}

export function ImageGallery({
  label = "Image gallery",
  images = [],
  imagesLight = [],
  imagesDark = [],
  videos = [],
}: ImageGalleryProps) {
  const [open, setOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const { resolvedTheme } = useTheme();

  const themedImages = resolvedTheme === "dark" ? imagesDark : imagesLight;

  const mediaItems: GalleryMediaItem[] = [
    ...images.map((item) => ({ ...item, kind: "image" as const })),
    ...themedImages.map((item) => ({ ...item, kind: "image" as const })),
    ...videos.map((item) => ({ ...item, kind: "video" as const })),
  ];

  if (mediaItems.length === 0) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Carousel
        aria-label={label}
        className="mt-4 w-full min-w-0 sm:px-10"
        opts={{ align: "start", slidesToScroll: 1 }}
      >
        <CarouselContent className="-ml-3 items-center">
          {mediaItems.map((item, index) => {
            const description = item.description?.trim();
            const altText =
              description || `${label}, ${item.kind} ${index + 1}`;

            return (
              <CarouselItem
                key={item.path}
                className="max-w-full basis-auto pl-3"
                aria-label={`${index + 1} of ${mediaItems.length}`}
              >
                <figure className="flex flex-col items-center">
                  <button
                    type="button"
                    aria-label={`Enlarge ${item.kind} ${index + 1} in ${label}`}
                    onClick={(event) => {
                      lastTriggerRef.current = event.currentTarget;
                      setSelectedIndex(index);
                      setOpen(true);
                    }}
                    className="block cursor-zoom-in overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-orange-500"
                  >
                    {item.kind === "image" ? (
                      <GalleryImage
                        src={item.path}
                        alt={altText}
                        width={600}
                        height={600}
                        sizes="(max-width: 640px) 70vw, 600px"
                        className="h-auto max-h-60 w-auto max-w-full object-contain sm:max-h-72"
                      />
                    ) : (
                      <GalleryVideo
                        src={item.path}
                        ariaLabel={altText}
                        className="h-auto max-h-60 w-auto max-w-full object-contain sm:max-h-72"
                      />
                    )}
                  </button>
                  {description && (
                    <figcaption className="mt-1.5 max-w-full text-center text-xs text-muted-foreground">
                      {description}
                    </figcaption>
                  )}
                </figure>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        {mediaItems.length > 1 && (
          <>
            <CarouselPrevious className="left-0 hidden sm:inline-flex" />
            <CarouselNext className="right-0 hidden sm:inline-flex" />
          </>
        )}
      </Carousel>

      <DialogContent
        className="w-[calc(100%-2rem)] max-w-6xl gap-3 p-4 sm:max-w-6xl sm:p-6"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          lastTriggerRef.current?.focus({ preventScroll: true });
        }}
      >
        <DialogHeader className="pr-8">
          <DialogTitle>{label}</DialogTitle>
          <DialogDescription>
            <span className="sm:hidden">Swipe to browse.</span>
            <span className="hidden sm:inline">
              Swipe or use the arrows to browse.
            </span>
          </DialogDescription>
        </DialogHeader>
        <Carousel
          aria-label={`${label}, enlarged media`}
          className="min-w-0 sm:px-10"
          opts={{ startIndex: selectedIndex, loop: mediaItems.length > 1 }}
        >
          <CarouselContent>
            {mediaItems.map((item, index) => {
              const description = item.description?.trim();
              const altText =
                description || `${label}, ${item.kind} ${index + 1}`;

              return (
                <CarouselItem
                  key={item.path}
                  className="flex flex-col items-center justify-center gap-3"
                  aria-label={`${index + 1} of ${mediaItems.length}`}
                >
                  {item.kind === "image" ? (
                    <GalleryImage
                      src={item.path}
                      alt={altText}
                      width={1600}
                      height={1600}
                      sizes="(max-width: 1280px) 85vw, 1100px"
                      className="h-auto max-h-[70dvh] w-auto max-w-full object-contain"
                    />
                  ) : (
                    <GalleryVideo
                      src={item.path}
                      ariaLabel={altText}
                      controls
                      className="h-auto max-h-[70dvh] w-auto max-w-full object-contain"
                    />
                  )}
                  {description && (
                    <p className="max-w-2xl text-center text-sm text-muted-foreground">
                      {description}
                    </p>
                  )}
                </CarouselItem>
              );
            })}
          </CarouselContent>
          {mediaItems.length > 1 && (
            <>
              <CarouselPrevious className="left-0 hidden sm:inline-flex" />
              <CarouselNext className="right-0 hidden sm:inline-flex" />
            </>
          )}
        </Carousel>
      </DialogContent>
    </Dialog>
  );
}
