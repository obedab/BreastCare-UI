import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <div className="px-4 py-16 text-center sm:px-6">
      <p className="text-5xl font-bold text-nav-active dark:text-indigo-300">404</p>
      <h1 className="mt-3 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted">This page does not exist or has moved.</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-lg bg-nav-active px-5 py-2.5 font-medium text-white hover:brightness-110"
      >
        Back to Home
      </Link>
    </div>
  )
}
