/**
 * Why: A screen shows that a project exists; a paragraph only says so.
 * What: Figure for one project screenshot.
 * Result: The picture and its caption, in the prerendered HTML and at their final size from the first
 *         paint. A missing file never reaches a reader: the prerender fails on it (CLAUDE.md §4).
 * Changelog: 2026-09-12 - Hide until loaded, replacing the "Visual preview" placeholder frame.
 *            2026-12-26 - Width and height set, so the page keeps its shape while images load.
 *            2026-12-27 - No longer hidden until loaded: the page jumped as each figure appeared, and
 *                         without JavaScript none ever did.
 */

/**
 * Screenshot figure.
 *
 * Input:  shot - { src: string path under /public, caption, width, height }.
 * Output: <figure>.
 */
export default function Screenshot({ shot }) {
  const { src, caption, width, height } = shot

  return (
    <figure className="overflow-hidden rounded-lg bg-secondary">
      <img
        src={src}
        width={width}
        height={height}
        alt={caption || 'Project screenshot'}
        loading="lazy"
        decoding="async"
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
