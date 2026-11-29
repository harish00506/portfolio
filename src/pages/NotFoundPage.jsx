import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function NotFoundPage() {
  return (
    <section className="section pt-28 sm:pt-32">
      <div className="container-x flex min-h-[50vh] flex-col items-start justify-center">
        <h1 className="display text-6xl font-semibold leading-none text-foreground sm:text-8xl">
          Not found
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Button className="mt-8" asChild>
          <Link to="/">
            Back home
          </Link>
        </Button>
      </div>
    </section>
  )
}
