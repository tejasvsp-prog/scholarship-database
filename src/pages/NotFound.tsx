import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-32 text-center">
      <div className="font-display text-7xl text-brand-600">404</div>
      <h1 className="mt-3 font-display text-3xl text-slate-900">Page not found</h1>
      <p className="mt-2 text-sm text-slate-600">
        The page you're looking for doesn't exist.
      </p>
      <Link to="/" className="mt-6 inline-block text-sm font-medium text-brand-700 hover:underline">
        ← Back home
      </Link>
    </div>
  );
}
