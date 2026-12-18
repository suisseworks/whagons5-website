// Drop-in for the next/image props this site uses (src, alt, width, height,
// fill, sizes, priority, quality, loading). It renders a plain <img> whose
// srcset points at /_img, the Worker's resizer (Cloudflare Images): each
// browser downloads the width it needs. SVGs, GIFs and remote images are
// served as they are.
import { forwardRef, type CSSProperties, type ImgHTMLAttributes } from 'react';

// The widths next/image offered, so layouts download the same sizes as before.
const DEVICE_WIDTHS = [640, 750, 828, 1080, 1200, 1920, 2048, 3840];
const SMALL_WIDTHS = [16, 32, 48, 64, 96, 128, 256, 384];
const ALL_WIDTHS = [...SMALL_WIDTHS, ...DEVICE_WIDTHS];

export type ImgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height' | 'loading'> & {
  src: string;
  alt: string;
  width?: number | `${number}`;
  height?: number | `${number}`;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  quality?: number;
  loading?: 'eager' | 'lazy';
};

/** Whether /_img can resize this source. */
export function resizable(src: string): boolean {
  return src.startsWith('/') && !src.startsWith('//') && /\.(?:jpe?g|png|webp|avif)$/i.test(src.split('?')[0]);
}

export function imgUrl(src: string, width: number, quality = 75): string {
  return `/_img?url=${encodeURIComponent(src)}&w=${width}&q=${quality}`;
}

// next/image's rule: every width, minus those too small for the narrowest
// viewport share named in `sizes` (e.g. 33vw drops widths under 640 × 0.33).
function responsiveWidths(sizes: string): number[] {
  const shares = [...sizes.matchAll(/(^|\s)(1?\d?\d)vw/g)].map((m) => Number(m[2]));
  if (!shares.length) return ALL_WIDTHS;
  const smallest = Math.min(...shares) * 0.01;
  return ALL_WIDTHS.filter((w) => w >= DEVICE_WIDTHS[0] * smallest);
}

function sources(src: string, width: number | undefined, sizes: string | undefined, quality: number) {
  if (!resizable(src)) return { src, srcSet: undefined };
  // With sizes, offer a width list (the browser picks by layout width).
  // Without, a fixed-width image gets 1x and 2x.
  const widths = sizes ? responsiveWidths(sizes) : !width
    ? DEVICE_WIDTHS
    : [...new Set([width, width * 2].map((w) => ALL_WIDTHS.find((option) => option >= w) ?? DEVICE_WIDTHS[DEVICE_WIDTHS.length - 1]))];
  const srcSet = sizes || !width
    ? widths.map((w) => `${imgUrl(src, w, quality)} ${w}w`).join(', ')
    : widths.map((w, i) => `${imgUrl(src, w, quality)} ${i + 1}x`).join(', ');
  return { src: imgUrl(src, widths[widths.length - 1], quality), srcSet };
}

const FILL: CSSProperties = { position: 'absolute', height: '100%', width: '100%', inset: 0, color: 'transparent' };

const Img = forwardRef<HTMLImageElement, ImgProps>(function Img(
  { src, alt, width, height, fill, sizes, priority, quality = 75, loading, style, decoding, ...rest },
  ref,
) {
  const w = width === undefined ? undefined : Number(width);
  const h = height === undefined ? undefined : Number(height);
  const { src: url, srcSet } = sources(src, w, sizes ?? (fill ? '100vw' : undefined), quality);
  return (
    <img
      ref={ref}
      {...rest}
      src={url}
      srcSet={srcSet}
      sizes={srcSet && (sizes || fill) ? (sizes ?? '100vw') : undefined}
      alt={alt}
      width={fill ? undefined : w}
      height={fill ? undefined : h}
      loading={priority ? 'eager' : (loading ?? 'lazy')}
      fetchPriority={priority ? 'high' : undefined}
      decoding={decoding ?? 'async'}
      style={fill ? { ...FILL, ...style } : { color: 'transparent', ...style }}
    />
  );
});

export default Img;
