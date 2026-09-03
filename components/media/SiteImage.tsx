import Image from "next/image";

type SiteImageProps = {
  src?: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

function ImageFallback() {
  return (
    <div className="image-fallback absolute inset-0" aria-hidden>
      <div className="absolute inset-[12%] border border-white/10 sm:inset-[14%]" />
    </div>
  );
}

/**
 * Reusable local image slot for company photography.
 * Pass a path under /public (e.g. /images/projects/proje-01.jpg).
 * When src is empty, a minimal professional fallback is shown.
 */
export function SiteImage({
  src,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
}: SiteImageProps) {
  const hasImage = typeof src === "string" && src.length > 0;

  return (
    <div
      className={`relative overflow-hidden bg-[#1a2129] ${className}`}
      role={hasImage ? undefined : "img"}
      aria-label={hasImage ? undefined : alt}
    >
      {hasImage ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <ImageFallback />
      )}
    </div>
  );
}

export function ProjectImage({
  src,
  alt,
  className = "",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false,
}: SiteImageProps) {
  return (
    <SiteImage
      src={src}
      alt={alt}
      className={className}
      priority={priority}
      sizes={sizes}
    />
  );
}

export function ProductImage({
  src,
  alt,
  className = "",
  sizes = "(max-width: 1024px) 100vw, 38vw",
  priority = false,
}: SiteImageProps) {
  return (
    <SiteImage
      src={src}
      alt={alt}
      className={className}
      priority={priority}
      sizes={sizes}
    />
  );
}
