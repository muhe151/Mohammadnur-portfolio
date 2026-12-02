import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center px-4 text-center">
      <div>
        <p className="font-display text-7xl font-bold gradient-text">404</p>
        <h1 className="mt-3 text-2xl font-semibold">Page Not Found</h1>
        <p className="mt-2 text-sm text-black/60 dark:text-white/60">The page you're looking for doesn't exist.</p>
        <Link to="/" className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-500">
          Go Home
        </Link>
      </div>
    </div>
  )
}