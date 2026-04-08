"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type SuspenseImageProps = Omit<ImageProps, "alt"> & {
  alt: string;
  wrapperClassName?: string;
};

export function SuspenseImage({ alt, className = "", onLoad, wrapperClassName = "", ...props }: SuspenseImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <span className={`absolute inset-0 block h-full w-full overflow-hidden ${wrapperClassName}`.trim()}>
      <span
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-br from-paradise-gray-100 to-paradise-gray-200 transition-opacity duration-500 ${loaded ? "opacity-0" : "opacity-100"}`}
      />
      <Image
        {...props}
        alt={alt}
        className={`${className} transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`.trim()}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
      />
    </span>
  );
}
