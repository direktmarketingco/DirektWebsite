import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { images, type ImageKey } from "@/content/images";

type PhotoProps = {
  name: ImageKey;
  locale: Locale;
  /** Responsive sizes hint, e.g. "(min-width: 1024px) 50vw, 100vw". Required for good srcsets. */
  sizes: string;
  /** Classes for the wrapper. Give it a size or an aspect ratio and a radius. */
  className?: string;
  imgClassName?: string;
  /** Above-the-fold images: load eagerly with high priority. */
  eager?: boolean;
  /** Decorative use: empty alt. */
  decorative?: boolean;
};

/** A photograph from the registry, filling its wrapper with object-cover. */
export function Photo({
  name,
  locale,
  sizes,
  className = "",
  imgClassName = "",
  eager = false,
  decorative = false,
}: PhotoProps) {
  const image = images[name];
  return (
    <div className={`relative overflow-hidden bg-surface-2 ${className}`}>
      <Image
        src={image.src}
        alt={decorative ? "" : image.alt[locale]}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className={`object-cover ${imgClassName}`}
        style={image.position ? { objectPosition: image.position } : undefined}
      />
    </div>
  );
}
