/**
 * Why: Long pages need jump links, and three pages had each grown their own copy of the same box
 *      (/rekhon, and twice on /rekhon/docs). A Laws of UX audit (Goal-Gradient Effect, Working Memory)
 *      also asked for one on long case studies and journal posts, which would have made five copies.
 * What: The "On this page" contents box: a title and a list of in-page links.
 * Result: One definition of the box. Same markup the three hand-written copies had.
 * Changelog: 2026-11-29 - Created from the three copies on RekhonPage and RekhonDocsPage.
 *            2026-12-27 - Each link is a 46 px tap target; they were 21 px tall on a phone.
 */

/**
 * On-page contents list.
 *
 * Input:  items     - [{ id, label, note? }]: the target element id, the link text, and an optional
 *                     muted suffix shown in brackets (a count, say).
 *         title     - the box's heading; default "On this page".
 *         ordered   - true to number the list (<ol>), for sections meant to be read in order.
 *         className - spacing from the caller; default "mt-14".
 * Output: <nav>, or null when `items` is empty.
 */
export default function OnThisPage({ items, title = 'On this page', ordered = false, className = 'mt-14' }) {
  if (!items?.length) return null
  const List = ordered ? 'ol' : 'ul'
  return (
    <nav aria-label={title} className={`${className} rounded-lg bg-secondary px-6 pb-3.5 pt-6`}>
      <h2 className="display text-xl font-bold text-foreground">{title}</h2>
      <List className="mt-1.5 grid gap-x-8 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="inline-block max-w-full break-words rounded-sm py-2.5 leading-relaxed text-foreground underline decoration-primary/60 underline-offset-[4px] transition-colors hover:text-primary hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {item.label}
              {item.note != null && (
                <>
                  {' '}
                  <span className="text-muted-foreground">({item.note})</span>
                </>
              )}
            </a>
          </li>
        ))}
      </List>
    </nav>
  )
}
