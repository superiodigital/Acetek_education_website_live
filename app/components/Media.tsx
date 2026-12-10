import Image from 'next/image';
import type { CSSProperties } from 'react';

type MediaProps = {
  src: string;
  alt: string;
  /** CSS aspect-ratio value, e.g. '16 / 9'. */
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
  /** CSS object-position — the focal point kept in view when cropping. */
  position?: string;
};

/**
 * Image slot with a fixed aspect ratio.
 *
 * Placeholders in public/media are SVG, which the image optimizer refuses to
 * process unless `dangerouslyAllowSVG` is set — so SVG sources bypass it. Swap
 * a placeholder for a real .jpg/.webp and it gets optimized automatically with
 * no code change.
 */
export function Media({
  src,
  alt,
  ratio = '16 / 9',
  sizes = '(max-width: 860px) 100vw, 50vw',
  priority,
  className,
  style,
  position,
}: MediaProps) {
  return (
    <div
      className={`media${className ? ` ${className}` : ''}`}
      style={{ aspectRatio: ratio, ...style }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={src.endsWith('.svg')}
        style={{ objectFit: 'cover', objectPosition: position }}
      />
    </div>
  );
}

type VideoBlockProps = {
  /** Poster frame shown before playback and while the source is missing. */
  poster: string;
  src: string;
  title: string;
  caption?: string;
};

/**
 * Native video with a poster frame. `preload="none"` means nothing downloads
 * until the viewer presses play, so an absent source file costs nothing and
 * simply leaves the poster on screen.
 */
export function VideoBlock({ poster, src, title, caption }: VideoBlockProps) {
  return (
    <figure className="film">
      <video
        className="film__player"
        poster={poster}
        preload="none"
        controls
        playsInline
        aria-label={title}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support embedded video.
      </video>
      {caption && <figcaption className="film__caption">{caption}</figcaption>}
    </figure>
  );
}
