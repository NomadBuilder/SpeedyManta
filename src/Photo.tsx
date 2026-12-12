type PhotoProps = {
  /** Path without extension, e.g. `/photos/learn-coast` */
  base: string
  alt: string
  width: number
  height: number
  /** Full-size webp width used in srcset */
  fullWidth?: number
  /** Optional smaller webp width (default 800 for landscape) */
  smWidth?: number
  /** Suffix for small webp file, default `-800` */
  smSuffix?: string
  sizes?: string
  className?: string
  priority?: boolean
}

/**
 * Serves WebP with a JPEG fallback. Expects:
 *   {base}.webp, {base}{smSuffix}.webp, {base}.jpg
 */
export function Photo({
  base,
  alt,
  width,
  height,
  fullWidth,
  smWidth = 800,
  smSuffix = '-800',
  sizes = '100vw',
  className,
  priority = false,
}: PhotoProps) {
  const full = fullWidth ?? width
  const webpSrcSet = `${base}${smSuffix}.webp ${smWidth}w, ${base}.webp ${full}w`

  return (
    <picture>
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        className={className}
        src={`${base}.jpg`}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
      />
    </picture>
  )
}
