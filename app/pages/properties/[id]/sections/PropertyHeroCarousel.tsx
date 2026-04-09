"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import { SuspenseImage } from "@/components/ui/suspense-image";

type PropertyHeroCarouselProps = {
  title: string;
  heroImage: string;
  galleryImages: string[];
};

export function PropertyHeroCarousel({ title, heroImage, galleryImages }: PropertyHeroCarouselProps) {
  const images = useMemo(() => [heroImage, ...galleryImages], [galleryImages, heroImage]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pendingIndex, setPendingIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [isEntering, setIsEntering] = useState(false);

  const animateTo = (nextIndex: number, nextDirection: "next" | "prev") => {
    if (pendingIndex !== null || nextIndex === currentIndex) {
      return;
    }

    setDirection(nextDirection);
    setPendingIndex(nextIndex);
    setIsEntering(false);

    setTimeout(() => {
      setCurrentIndex(nextIndex);
      setPendingIndex(null);
      setIsEntering(false);
    }, 260);
  };

  useEffect(() => {
    if (pendingIndex === null) {
      return;
    }

    const timer = window.requestAnimationFrame(() => {
      setIsEntering(true);
    });

    return () => {
      window.cancelAnimationFrame(timer);
    };
  }, [pendingIndex]);

  const handlePrev = () => {
    const nextIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    animateTo(nextIndex, "prev");
  };

  const handleNext = () => {
    const nextIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    animateTo(nextIndex, "next");
  };

  const currentExitClass =
    pendingIndex === null
      ? "translate-x-0 opacity-100"
      : direction === "next"
        ? "-translate-x-8 opacity-0"
        : "translate-x-8 opacity-0";

  const incomingStartClass = direction === "next" ? "translate-x-8 opacity-0" : "-translate-x-8 opacity-0";
  const incomingClass = isEntering ? "translate-x-0 opacity-100" : incomingStartClass;

  return (
    <div className="relative h-[260px] overflow-hidden bg-[#f7f7f7] sm:h-[420px] lg:h-[540px]">
      <div className={`absolute inset-0 transition-all duration-250 ease-out ${currentExitClass}`}>
        <SuspenseImage src={images[currentIndex]} alt={title} fill priority sizes="(max-width: 1024px) 100vw, 1240px" className="object-cover" />
      </div>

      {pendingIndex !== null ? (
        <div className={`absolute inset-0 transition-all duration-250 ease-out ${incomingClass}`}>
          <SuspenseImage src={images[pendingIndex]} alt={title} fill sizes="(max-width: 1024px) 100vw, 1240px" className="object-cover" />
        </div>
      ) : null}

      <button
        type="button"
        aria-label="Previous property image"
        onClick={handlePrev}
        className="absolute left-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white"
      >
        <Image src="/images/svg/property-details-arrow-left.svg" alt="" aria-hidden="true" width={20} height={20} className="h-5 w-5 -rotate-90" />
      </button>

      <button
        type="button"
        aria-label="Next property image"
        onClick={handleNext}
        className="absolute right-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white"
      >
        <Image src="/images/svg/property-details-arrow-right.svg" alt="" aria-hidden="true" width={20} height={20} className="h-5 w-5 rotate-90" />
      </button>
    </div>
  );
}
