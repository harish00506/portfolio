/**
 * Why: A mistyped or outdated link should end in a way back, not a dead end.
 * What: The page shown for any address the site does not have. The prerender writes it as 404.html.
 * Result: One plain message and one button home, under the site's normal navigation.
 * Changelog: 2026-12-27 - The heading uses the shared page-title style, which also stops it running off a
 *            phone at 200% text size. The button is 44 px tall.
 */
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function NotFoundPage() {
  return (
    <section className="section pt-28 sm:pt-32">
      <div className="container-x flex min-h-[50vh] flex-col items-start justify-center">
        <h1 className="section-title">
          Not found
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Button className="mt-8 h-11" asChild>
          <Link to="/">Back home</Link>
        </Button>
      </div>
    </section>
  )
}
