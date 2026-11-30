export interface SaintPortraitData {
  /** Path under /public, e.g. /images/apostles/saint-andrew-apostle.webp (480x640 WebP). */
  src: string;
  alt: string;
  /** Artist, date and collection, shown as the caption. */
  credit: string;
}

/**
 * Hero portrait for a saint's page. Self-hosted 480x640 WebP (about 10-40 KB), with fixed
 * dimensions so it causes no layout shift. It sits near the top, so it loads eagerly with high priority.
 */
export function SaintPortrait({ src, alt, credit }: SaintPortraitData) {
  return (
    <figure className="mb-10">
      <div className="aspect-[4/3] sm:aspect-video bg-amber-50 rounded-2xl flex items-center justify-center overflow-hidden">
        <img
          src={src}
          alt={alt}
          width={480}
          height={640}
          decoding="async"
          {...{ fetchpriority: "high" }}
          className="h-full w-auto object-contain"
        />
      </div>
      <figcaption className="text-sm text-text-muted text-center mt-2">{credit}</figcaption>
    </figure>
  );
}
