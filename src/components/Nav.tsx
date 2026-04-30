import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../store';

export function Nav() {
  const { user, signOut, overallCompleteness } = useStore();
  const navigate = useNavigate();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-2 text-sm font-medium transition ${
      isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-100'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white shadow-sm">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2">
              <path d="M12 3l9 6-9 6-9-6 9-6z" />
              <path d="M3 14l9 6 9-6" />
            </svg>
          </div>
          <span className="font-display text-xl text-slate-900">ScholarHub</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/browse" className={linkClass}>
            Browse
          </NavLink>
          {user && (
            <>
              <NavLink to="/dashboard" className={linkClass}>
                My Scholarships
              </NavLink>
              <NavLink to="/common-app" className={linkClass}>
                Common App
              </NavLink>
            </>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <div className="hidden items-center gap-2 sm:flex">
                <div className="text-right">
                  <div className="text-xs font-medium text-slate-900">{user.name}</div>
                  <div className="text-[11px] text-slate-500">
                    Profile {overallCompleteness}% complete
                  </div>
                </div>
                <div className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700">
                  {user.name.slice(0, 1).toUpperCase()}
                </div>
              </div>
              <button
                onClick={() => {
                  signOut();
                  navigate('/');
                }}
                className="rounded-md px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/signin"
                className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Sign in
              </Link>
              <Link
                to="/signin?mode=signup"
                className="rounded-lg bg-brand-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-brand-700"
              >
                Create account
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
