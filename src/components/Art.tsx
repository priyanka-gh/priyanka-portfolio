import Image, { type StaticImageData } from "next/image";

// A manga illustration that fills its panel. The parent must be position: relative.
export function Art({
  src,
  alt,
  sizes,
  position = "50% 20%",
  preload = false,
  className,
}: {
  src: StaticImageData;
  alt: string;
  sizes: string;
  position?: string;
  preload?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      quality={85}
      placeholder="blur"
      preload={preload}
      className={className ? `art ${className}` : "art"}
      style={{ objectPosition: position }}
    />
  );
}
