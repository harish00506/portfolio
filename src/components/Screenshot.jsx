/**
 * Why: Case studies reserve image slots before the screenshots exist. A missing file must not show a
 *      broken image or a placeholder frame, and the slot should appear by itself once the file is added
 *      under /public/projects/<slug>/.
 * What: Figure for one project screenshot.
 * Result: The figure stays hidden until its image has actually loaded; a missing image renders nothing.
 * Changelog: 2026-09-12 - Hide until loaded, replacing the "Visual preview" placeholder frame.
 *            2026-12-26 - Width and height set, so the page keeps its shape while images load.
 */
import { useEffect, useRef, useState } from 'react'

/**
 * Screenshot figure.
 *
 * Input:  shot - { src: string path under /public, caption, width, height }.
 * Output: <figure>, hidden until the image loads.
 */
export default function Screenshot({ shot }) {
  const { src, caption, width, height } = shot
  const imgRef = useRef(null)
  const [loaded, setLoaded] = useState(false)

  // A prerendered image can finish loading before React hydrates, and then onLoad never fires.
  useEffect(() => {
    const img = imgRef.current
    if (img?.complete && img.naturalWidth > 0) setLoaded(true)
  }, [])

  return (
    <figure
      hidden={!loaded}
      className="overflow-hidden rounded-lg bg-secondary"
    >
      {/* No loading="lazy": a lazy image inside a hidden figure would never start loading. */}
      <img
        ref={imgRef}
        src={src}
        width={width}
        height={height}
        alt={caption || 'Project screenshot'}
        onLoad={() => setLoaded(true)}
        className="h-auto w-full"
      />
      {caption && (
        <figcaption className="px-4 py-2.5 text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
